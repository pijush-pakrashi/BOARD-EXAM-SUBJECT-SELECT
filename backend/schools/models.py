from django.db import models
from django.conf import settings

class School(models.Model):
    class SchoolType(models.TextChoices):
        GOVERNMENT = 'GOVERNMENT', 'Government'
        PRIVATE = 'PRIVATE', 'Private'

    name = models.CharField(max_length=255)
    school_code = models.CharField(max_length=50, unique=True, default='SCH-101', help_text="Official School Code / Index / DISE Code")
    school_type = models.CharField(max_length=20, choices=SchoolType.choices)
    address = models.TextField()
    district = models.CharField(max_length=100)
    state = models.CharField(max_length=100, default='West Bengal')
    pin_code = models.CharField(max_length=10)
    phone = models.CharField(max_length=15, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.school_code})"


class Subject(models.Model):
    name = models.CharField(max_length=100)
    name_bn = models.CharField(max_length=100, help_text="Bengali name")
    is_default = models.BooleanField(default=False)
    school = models.ForeignKey(School, on_delete=models.CASCADE, null=True, blank=True, related_name='subjects', help_text="Null means global default")

    def __str__(self):
        return f"{self.name} ({self.name_bn})"


class SchoolAdminProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='school_admin_profile')
    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name='admins')
    designation = models.CharField(max_length=100, default='Assistant Principal')
    upi_id = models.CharField(max_length=100, help_text="Assistant Principal UPI ID for Science Upgrades")
    account_holder_name = models.CharField(max_length=100)
    is_verified = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.user.username} - {self.school.name}"
