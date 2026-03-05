import pandas as pd
import numpy as np
import re
import tldextract
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

# -----------------------------
# 1️⃣ Load Dataset
# -----------------------------

df = pd.read_csv("phishing_dataset.csv")

# Convert labels to numbers
df["label"] = df["type"].map({
    "phishing": 1,
    "legitimate": 0
})

# -----------------------------
# 2️⃣ Feature Engineering (URL Features)
# -----------------------------

def extract_url_features(url):
    features = {}

    features['url_length'] = len(url)
    features['num_dots'] = url.count('.')
    features['has_https'] = 1 if url.startswith("https") else 0
    features['has_ip'] = 1 if re.search(r'\d+\.\d+\.\d+\.\d+', url) else 0
    features['num_special_chars'] = len(re.findall(r'[@\-]', url))

    return features

# Apply feature extraction
url_features = df["url"].apply(extract_url_features).apply(pd.Series)
df = pd.concat([df, url_features], axis=1)

# -----------------------------
# 3️⃣ Prepare Training Data
# -----------------------------

X = df[[
    "url_length",
    "num_dots",
    "has_https",
    "has_ip",
    "num_special_chars"
]]

y = df["label"]

# -----------------------------
# 4️⃣ Train Test Split
# -----------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# -----------------------------
# 5️⃣ Train AI Model
# -----------------------------

model = RandomForestClassifier(n_estimators=200)
model.fit(X_train, y_train)

# -----------------------------
# 6️⃣ Evaluate Model
# -----------------------------

predictions = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, predictions))
print(classification_report(y_test, predictions))

# Save model
joblib.dump(model, "phishing_model.pkl")

print("Model Saved Successfully!")
# -----------------------------
# 🔍 Predict New URL
# -----------------------------

def predict_url(url):
    features = extract_url_features(url)
    feature_df = pd.DataFrame([features])
    result = model.predict(feature_df)

    if result[0] == 1:
        return "❌ Dangerous (Phishing)"
    else:
        return "✅ Safe (Legitimate)"


# Test User Input
while True:
    user_url = input("\nEnter URL to check (or type exit): ")

    if user_url.lower() == "exit":
        break

    print("Result:", predict_url(user_url))