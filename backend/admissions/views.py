from rest_framework import generics, status, views
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import AdmissionApplication, SubjectMark, StreamResult
from schools.models import School, Subject
from accounts.models import StudentProfile
from .serializers import (
    AdmissionApplicationSerializer, 
    AdmissionSubmitSerializer, 
    AdmissionDetailSerializer
)
from .utils import calculate_percentage, determine_stream, check_upgrade_eligibility, check_polytechnic_eligibility
from django.db import transaction

class AdmissionSubmitView(views.APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = AdmissionSubmitSerializer(data=request.data)
        if serializer.is_valid():
            with transaction.atomic():
                data = serializer.validated_data
                user = request.user

                try:
                    school = School.objects.get(id=data['school_id'])
                except School.DoesNotExist:
                    return Response({"error": "School not found"}, status=status.HTTP_404_NOT_FOUND)

                # Create or Update Student Profile
                profile, created = StudentProfile.objects.get_or_create(
                    user=user,
                    defaults={
                        'admit_card_number': data['admit_card_number'],
                        'roll_number': data['roll_number']
                    }
                )

                # Create Admission Application
                application = AdmissionApplication.objects.create(
                    student=user,
                    school=school,
                    academic_year=data['academic_year']
                )

                marks_list = data['marks']
                total_obtained, total_full, percentage = calculate_percentage(marks_list)

                # Create Subject Marks
                for mark_data in marks_list:
                    subject = Subject.objects.get(id=mark_data['subject_id'])
                    SubjectMark.objects.create(
                        admission=application,
                        subject=subject,
                        full_marks=mark_data.get('full_marks', 100),
                        marks_obtained=mark_data['marks_obtained']
                    )

                recommended_stream = determine_stream(percentage)
                final_stream = recommended_stream
                
                # Update Student Profile
                profile.class_10_percentage = percentage
                profile.assigned_stream = final_stream
                profile.linked_school = school
                profile.save()

                # Create Result
                result = StreamResult.objects.create(
                    admission=application,
                    total_marks=total_obtained,
                    total_full_marks=total_full,
                    percentage=percentage,
                    recommended_stream=recommended_stream,
                    final_stream=final_stream,
                    polytechnic_eligible=check_polytechnic_eligibility(percentage)
                )

                return Response({
                    "message": "Admission application submitted successfully",
                    "application_id": application.id,
                    "stream": final_stream
                }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class StreamCheckView(views.APIView):
    def post(self, request):
        marks_list = request.data.get('marks', [])
        if not marks_list:
            return Response({"error": "Marks list required"}, status=status.HTTP_400_BAD_REQUEST)
        
        total_obtained, total_full, percentage = calculate_percentage(marks_list)
        recommended_stream = determine_stream(percentage)
        upgrade_eligible = check_upgrade_eligibility(percentage)
        polytechnic = check_polytechnic_eligibility(percentage)

        return Response({
            "percentage": percentage,
            "recommended_stream": recommended_stream,
            "upgrade_eligible": upgrade_eligible,
            "polytechnic_eligible": polytechnic
        })

class AdmissionDetailView(generics.RetrieveAPIView):
    queryset = AdmissionApplication.objects.all()
    serializer_class = AdmissionDetailSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'STUDENT':
            return AdmissionApplication.objects.filter(student=user)
        elif user.role == 'SCHOOL_ADMIN':
            return AdmissionApplication.objects.filter(school=user.school_admin_profile.school)
        return AdmissionApplication.objects.all()

class AdmissionListView(generics.ListAPIView):
    serializer_class = AdmissionDetailSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'STUDENT':
            return AdmissionApplication.objects.filter(student=user)
        elif user.role == 'SCHOOL_ADMIN':
            return AdmissionApplication.objects.filter(school=user.school_admin_profile.school)
        return AdmissionApplication.objects.all()
