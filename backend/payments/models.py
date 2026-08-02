from django.db import models
from django.conf import settings
from admissions.models import AdmissionApplication

class Payment(models.Model):
    class PaymentMethod(models.TextChoices):
        QR = 'QR', 'QR Code'
        UPI = 'UPI', 'UPI'
        MANUAL = 'MANUAL', 'Manual'

    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Pending'
        COMPLETED = 'COMPLETED', 'Completed'
        FAILED = 'FAILED', 'Failed'

    admission = models.ForeignKey(AdmissionApplication, on_delete=models.CASCADE, related_name='payments')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=1500)
    payment_method = models.CharField(max_length=20, choices=PaymentMethod.choices, default=PaymentMethod.QR)
    transaction_id = models.CharField(max_length=100, blank=True, null=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    qr_code_image = models.ImageField(upload_to='qr_codes/', blank=True, null=True)
    upi_id = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"{self.student.username} - {self.amount} - {self.status}"
