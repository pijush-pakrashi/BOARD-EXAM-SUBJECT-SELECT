from django.utils import timezone
from rest_framework import generics, status, views
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Payment
from admissions.models import AdmissionApplication
from .serializers import PaymentSerializer, PaymentCreateSerializer, PaymentVerifySerializer
from .utils import generate_upi_qr
from accounts.permissions import IsSchoolAdmin

class GeneratePaymentQRView(views.APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PaymentCreateSerializer(data=request.data)
        if serializer.is_valid():
            admission_id = serializer.validated_data['admission_id']
            amount = serializer.validated_data.get('amount', 1500)
            
            try:
                admission = AdmissionApplication.objects.get(id=admission_id, student=request.user)
            except AdmissionApplication.DoesNotExist:
                return Response({"error": "Admission application not found."}, status=status.HTTP_404_NOT_FOUND)
            
            try:
                admin_profile = admission.school.admins.first()
                if not admin_profile:
                     return Response({"error": "School has no admin with UPI setup."}, status=status.HTTP_400_BAD_REQUEST)
                upi_id = admin_profile.upi_id
                payee_name = admin_profile.account_holder_name
            except Exception as e:
                return Response({"error": "Failed to get school UPI details."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

            transaction_note = f"Upgrade to Science for {request.user.username}"
            qr_path = generate_upi_qr(upi_id, amount, payee_name, transaction_note)

            payment = Payment.objects.create(
                admission=admission,
                student=request.user,
                amount=amount,
                upi_id=upi_id,
                qr_code_image=qr_path
            )

            return Response({
                "message": "Payment initiated.",
                "payment_id": payment.id,
                "qr_code_url": request.build_absolute_uri(payment.qr_code_image.url) if payment.qr_code_image else None
            }, status=status.HTTP_201_CREATED)
            
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyPaymentView(views.APIView):
    permission_classes = [IsAuthenticated, IsSchoolAdmin]

    def post(self, request):
        serializer = PaymentVerifySerializer(data=request.data)
        if serializer.is_valid():
            payment_id = serializer.validated_data['payment_id']
            transaction_id = serializer.validated_data['transaction_id']
            
            try:
                payment = Payment.objects.get(id=payment_id)
            except Payment.DoesNotExist:
                return Response({"error": "Payment not found."}, status=status.HTTP_404_NOT_FOUND)

            if payment.status == Payment.Status.COMPLETED:
                 return Response({"message": "Payment already completed."}, status=status.HTTP_400_BAD_REQUEST)
                 
            payment.status = Payment.Status.COMPLETED
            payment.transaction_id = transaction_id
            payment.completed_at = timezone.now()
            payment.save()

            # Upgrade stream
            result = payment.admission.result
            if result.recommended_stream == 'Commerce' and payment.amount >= 1500:
                result.final_stream = 'Science'
                result.is_upgraded = True
                result.save()
                
                profile = payment.student.student_profile
                profile.assigned_stream = 'Science'
                profile.save()
                
                payment.admission.status = AdmissionApplication.Status.UPGRADED
                payment.admission.save()

            return Response({"message": "Payment verified and stream upgraded."}, status=status.HTTP_200_OK)
            
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class PaymentDetailView(generics.RetrieveAPIView):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role == 'STUDENT':
            return Payment.objects.filter(student=self.request.user)
        return Payment.objects.all()

class PaymentListView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'STUDENT':
            return Payment.objects.filter(student=user)
        elif user.role == 'SCHOOL_ADMIN':
            return Payment.objects.filter(admission__school=user.school_admin_profile.school)
        return Payment.objects.all()
