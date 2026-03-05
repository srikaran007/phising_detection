import pytesseract
import cv2
import joblib
from PIL import Image

# Tesseract path (Windows)
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

# Load trained SMS model
model = joblib.load("sms_model.pkl")
vectorizer = joblib.load("sms_vectorizer.pkl")

# ----------------------------
# OCR TEXT EXTRACTION
# ----------------------------

def extract_text(image_path):

    img = cv2.imread(image_path)

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    text = pytesseract.image_to_string(gray)

    return text


# ----------------------------
# PREDICT
# ----------------------------

def predict_text(text):

    vec = vectorizer.transform([text])

    result = model.predict(vec)

    if result[0] == 1:
        return "❌ Phishing Detected"
    else:
        return "✅ Safe Message"


# ----------------------------
# MAIN PROGRAM
# ----------------------------

while True:

    path = input("\nEnter screenshot path (or exit): ")

    if path.lower() == "exit":
        break

    text = extract_text(path)

    print("\nExtracted Text:\n", text)

    result = predict_text(text)

    print("\nResult:", result)