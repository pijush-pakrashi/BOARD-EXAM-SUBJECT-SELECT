from django.contrib import admin
from .models import School, Subject, SchoolAdminProfile

admin.site.register(School)
admin.site.register(Subject)
admin.site.register(SchoolAdminProfile)
