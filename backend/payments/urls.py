from django.urls import path
from .views import GeneratePaymentQRView, VerifyPaymentView, PaymentDetailView, PaymentListView

urlpatterns = [
    path('', PaymentListView.as_view(), name='payment-list'),
    path('generate-qr/', GeneratePaymentQRView.as_view(), name='generate-qr'),
    path('verify/', VerifyPaymentView.as_view(), name='verify-payment'),
    path('<int:pk>/', PaymentDetailView.as_view(), name='payment-detail'),
]
