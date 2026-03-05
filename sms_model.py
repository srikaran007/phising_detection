import pandas as pd
import re
import nltk
import joblib

from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score

from imblearn.over_sampling import SMOTE

nltk.download("stopwords")
nltk.download("wordnet")

# ----------------------------
# LOAD DATASET
# ----------------------------

df = pd.read_csv("sms_dataset.csv", encoding="latin-1")

df = df[["v1","v2"]]
df.columns = ["label","text"]

df["label"] = df["label"].map({
    "ham":0,
    "spam":1
})

print("Dataset shape:", df.shape)
print(df["label"].value_counts())

# ----------------------------
# TEXT CLEANING
# ----------------------------

stop_words = set(stopwords.words("english"))
lemmatizer = WordNetLemmatizer()

def preprocess(text):

    text = str(text).lower()
    text = re.sub(r'\d+',' ',text)
    text = re.sub(r'[^a-z\s]',' ',text)

    words = text.split()

    words = [lemmatizer.lemmatize(w) for w in words if w not in stop_words]

    return " ".join(words)

df["clean_text"] = df["text"].apply(preprocess)

# ----------------------------
# TF-IDF
# ----------------------------

vectorizer = TfidfVectorizer(max_features=10000,ngram_range=(1,2))

X = vectorizer.fit_transform(df["clean_text"])
y = df["label"]

# ----------------------------
# HANDLE IMBALANCE (SMOTE)
# ----------------------------

smote = SMOTE(random_state=42)

X_res,y_res = smote.fit_resample(X,y)

print("After balancing:")
print(pd.Series(y_res).value_counts())

# ----------------------------
# TRAIN TEST SPLIT
# ----------------------------

X_train,X_test,y_train,y_test = train_test_split(
    X_res,
    y_res,
    test_size=0.2,
    random_state=42
)

# ----------------------------
# MODEL
# ----------------------------

model = LogisticRegression(max_iter=2000)

model.fit(X_train,y_train)

# ----------------------------
# EVALUATION
# ----------------------------

pred = model.predict(X_test)

print("\nAccuracy:",accuracy_score(y_test,pred))
print(classification_report(y_test,pred))

# ----------------------------
# SAVE MODEL
# ----------------------------

joblib.dump(model,"sms_model.pkl")
joblib.dump(vectorizer,"sms_vectorizer.pkl")

print("\nModel Saved Successfully!")

# ----------------------------
# PREDICTION
# ----------------------------

spam_keywords = [
    "otp","pin","bank","verify","claim","prize","winner",
    "lottery","click","urgent","account","password"
]

def predict_sms(text):

    clean = preprocess(text)

    vec = vectorizer.transform([clean])

    prediction = model.predict(vec)[0]

    # keyword boost
    for word in spam_keywords:
        if word in text.lower():
            prediction = 1

    if prediction == 1:
        return "❌ Spam SMS"
    else:
        return "✅ Safe SMS"

# ----------------------------
# INTERACTIVE TEST
# ----------------------------

while True:

    msg = input("\nEnter SMS (type exit): ")

    if msg.lower()=="exit":
        break

    print("Result:",predict_sms(msg))