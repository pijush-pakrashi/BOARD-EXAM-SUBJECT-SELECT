from rest_framework import viewsets, generics
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import School, Subject, SchoolAdminProfile
from .serializers import SchoolSerializer, SchoolListSerializer, SubjectSerializer, SchoolAdminProfileSerializer
from accounts.permissions import IsSchoolAdmin

class SchoolViewSet(viewsets.ModelViewSet):
    queryset = School.objects.all()
    
    def get_serializer_class(self):
        if self.action == 'list':
            return SchoolListSerializer
        return SchoolSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated, IsSchoolAdmin]
        return [permission() for permission in permission_classes]

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated, IsSchoolAdmin]
        return [permission() for permission in permission_classes]

class SchoolAdminRegistrationView(generics.CreateAPIView):
    serializer_class = SchoolAdminProfileSerializer
    permission_classes = [IsAuthenticated] # Or AllowAny if they register the school admin profile at the same time as user

