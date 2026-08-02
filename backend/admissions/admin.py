from django.contrib import admin
from .models import AdmissionApplication, SubjectMark, StreamResult

admin.site.register(AdmissionApplication)
admin.site.register(SubjectMark)
admin.site.register(StreamResult)
