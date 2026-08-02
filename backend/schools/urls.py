from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SchoolViewSet, SubjectViewSet, SchoolAdminRegistrationView

router = DefaultRouter()
router.register(r'schools', SchoolViewSet)
router.register(r'subjects', SubjectViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('admin-register/', SchoolAdminRegistrationView.as_view(), name='school_admin_register'),
]
