import os
import joblib
import re
import pandas as pd
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

nltk.download("stopwords", quiet=True)
nltk.download("wordnet", quiet=True)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

PHISHING_MODEL_PATH = os.path.join(BASE_DIR, "phishing_model.pkl")
SMS_MODEL_PATH = os.path.join(BASE_DIR, "sms_model.pkl")
SMS_VECTORIZER_PATH = os.path.join(BASE_DIR, "sms_vectorizer.pkl")

try:
    phishing_model = joblib.load(PHISHING_MODEL_PATH)
except Exception as e:
    print(f"Error loading phishing model: {e}")
    phishing_model = None

try:
    sms_model = joblib.load(SMS_MODEL_PATH)
    sms_vectorizer = joblib.load(SMS_VECTORIZER_PATH)
except Exception as e:
    print(f"Error loading SMS model/vectorizer: {e}")
    sms_model = None
    sms_vectorizer = None

stop_words = set(stopwords.words("english"))
lemmatizer = WordNetLemmatizer()

def extract_url_features(url):
    features = {}
    features['url_length'] = len(url)
    features['num_dots'] = url.count('.')
    features['has_https'] = 1 if url.startswith("https") else 0
    features['has_ip'] = 1 if re.search(r'\d+\.\d+\.\d+\.\d+', url) else 0
    features['num_special_chars'] = len(re.findall(r'[@\-]', url))
    return features

def predict_url(url):
    if not phishing_model:
        return "Model Error"
    features = extract_url_features(url)
    feature_df = pd.DataFrame([features])
    result = phishing_model.predict(feature_df)
    if result[0] == 1:
        return "Phishing detected"
    else:
        return "Safe URL"

def preprocess_sms(text):
    text = str(text).lower()
    text = re.sub(r'\d+',' ',text)
    text = re.sub(r'[^a-z\s]',' ',text)
    words = text.split()
    words = [lemmatizer.lemmatize(w) for w in words if w not in stop_words]
    return " ".join(words)

spam_keywords = [
    "otp","pin","bank","verify","claim","prize","winner",
    "lottery","click","urgent","account","password"
]

def predict_sms(text):
    if not sms_model or not sms_vectorizer:
        return "Model Error"
    clean = preprocess_sms(text)
    vec = sms_vectorizer.transform([clean])
    prediction = sms_model.predict(vec)[0]
    
    for word in spam_keywords:
        if word in text.lower():
            prediction = 1

    if prediction == 1:
        return "Spam SMS"
    else:
        return "Safe SMS"
