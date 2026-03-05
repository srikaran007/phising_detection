from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from django.core.files.storage import default_storage
from django.core.files.base import ContentFile
from .ai_models import predict_url, predict_sms
from .ocr_service import extract_text
import os

@api_view(['POST'])
def check_url(request):
    url = request.data.get('url', '')
    if not url:
        return Response({'error': 'URL is required'}, status=400)
    
    result = predict_url(url)
    return Response({'result': result})

@api_view(['POST'])
def check_sms(request):
    sms = request.data.get('sms', '')
    if not sms:
        return Response({'error': 'SMS is required'}, status=400)
    
    result = predict_sms(sms)
    return Response({'result': result})

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def scan_screenshot(request):
    file_obj = request.FILES.get('image')
    if not file_obj:
        return Response({'error': 'Image is required'}, status=400)
    
    file_name = default_storage.save(file_obj.name, ContentFile(file_obj.read()))
    file_path = default_storage.path(file_name)
    
    extracted_text = extract_text(file_path)
    
    # To map to phishing vs spam based on user instructions?
    # User prompt: 
    # Response: {"extracted_text": "...", "result": "Phishing detected"}
    # The predict_sms returns "Spam SMS" or "Safe SMS".
    sms_result = predict_sms(extracted_text) if extracted_text else "Safe SMS"
    result = "Phishing detected" if sms_result == "Spam SMS" else "Safe"
    
    if os.path.exists(file_path):
        os.remove(file_path)
    
    return Response({
        'extracted_text': extracted_text,
        'result': result
    })
