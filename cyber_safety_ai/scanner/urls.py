from django.urls import path
from . import views

urlpatterns = [
    path('check-url/', views.check_url, name='check-url'),
    path('check-sms/', views.check_sms, name='check-sms'),
    path('scan-screenshot/', views.scan_screenshot, name='scan-screenshot'),
]
