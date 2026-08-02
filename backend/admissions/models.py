from django.db import models
from django.conf import settings
from schools.models import School, Subject

class AdmissionApplication(models.Model):
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Pending'
        APPROVED = 'APPROVED', 'Approved'
        REJECTED = 'REJECTED', 'Rejected'
        UPGRADED = 'UPGRADED', 'Upgraded'

    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='admissions')
    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name='applications')
    academic_year = models.CharField(max_length=9)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} - {self.school.name} ({self.academic_year})"


class SubjectMark(models.Model):
    admission = models.ForeignKey(AdmissionApplication, on_delete=models.CASCADE, related_name='marks')
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    full_marks = models.IntegerField(default=100)
    marks_obtained = models.DecimalField(max_digits=5, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.admission.student.username} - {self.subject.name}: {self.marks_obtained}/{self.full_marks}"


class StreamResult(models.Model):
    admission = models.OneToOneField(AdmissionApplication, on_delete=models.CASCADE, related_name='result')
    total_marks = models.DecimalField(max_digits=6, decimal_places=2)
    total_full_marks = models.IntegerField()
    percentage = models.DecimalField(max_digits=5, decimal_places=2)
    recommended_stream = models.CharField(max_length=50)
    final_stream = models.CharField(max_length=50)
    is_upgraded = models.BooleanField(default=False)
    polytechnic_eligible = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.admission.student.username} - {self.percentage}% - {self.final_stream}"
