import joblib
import pytesseract
import cv2

# Load models
url_model = joblib.load("phishing_model.pkl")
sms_model = joblib.load("sms_model.pkl")
sms_vectorizer = joblib.load("sms_vectorizer.pkl")

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

# -------------------------
# URL CHECK
# -------------------------

def check_url(url):

    if "@" in url or "-" in url or "login" in url:
        return "⚠ Suspicious URL"
    else:
        return "✅ URL looks safe"

# -------------------------
# SMS CHECK
# -------------------------

def check_sms(text):

    vec = sms_vectorizer.transform([text])
    result = sms_model.predict(vec)

    if result[0] == 1:
        return "❌ Spam SMS"
    else:
        return "✅ Safe SMS"

# -------------------------
# SCREENSHOT CHECK
# -------------------------

def scan_screenshot(path):

    img = cv2.imread(path)

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    text = pytesseract.image_to_string(gray)

    print("\nExtracted Text:\n", text)

    return check_sms(text)

# -------------------------
# MAIN MENU
# -------------------------

while True:

    print("\nCyber Safety AI")
    print("1. Scan URL")
    print("2. Scan SMS")
    print("3. Scan Screenshot")
    print("4. Exit")

    choice = input("Select option: ")

    if choice == "1":

        url = input("Enter URL: ")

        print(check_url(url))

    elif choice == "2":

        sms = input("Enter SMS: ")

        print(check_sms(sms))

    elif choice == "3":

        path = input("Enter screenshot path: ")

        print(scan_screenshot(path))

    elif choice == "4":

        break
