from django.db import models
from django.contrib.auth.models import AbstractUser
from schools.models import School

class User(AbstractUser):
    class Role(models.TextChoices):
        STUDENT = 'STUDENT', 'Student'
        SCHOOL_ADMIN = 'SCHOOL_ADMIN', 'School Admin'
        SUPER_ADMIN = 'SUPER_ADMIN', 'Super Admin'

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.STUDENT)
    phone = models.CharField(max_length=15, blank=True, null=True)
    is_verified = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    admit_card_number = models.CharField(max_length=50, unique=True)
    roll_number = models.CharField(max_length=50)
    class_10_percentage = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    assigned_stream = models.CharField(max_length=20, blank=True, null=True)
    admission_status = models.CharField(max_length=20, default='PENDING')
    linked_school = models.ForeignKey(School, on_delete=models.SET_NULL, null=True, blank=True, related_name='students')

    def __str__(self):
        return f"{self.user.username} - {self.admit_card_number}"
