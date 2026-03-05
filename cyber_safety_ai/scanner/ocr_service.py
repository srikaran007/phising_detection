import cv2
import pytesseract
import numpy as np
import os

def extract_text(image_path):
    try:
        # Check if tesseract is installed in default windows path, sometimes helps
        tesseract_path = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
        if os.path.exists(tesseract_path):
            pytesseract.pytesseract.tesseract_cmd = tesseract_path

        image = cv2.imread(image_path)
        if image is None:
            return ""
        
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        text = pytesseract.image_to_string(gray)
        return text.strip()
    except Exception as e:
        print(f"OCR Error: {e}")
        return ""
