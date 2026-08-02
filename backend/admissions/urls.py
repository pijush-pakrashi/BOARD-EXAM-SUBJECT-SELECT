from django.urls import path
from .views import AdmissionSubmitView, StreamCheckView, AdmissionDetailView, AdmissionListView

urlpatterns = [
    path('', AdmissionListView.as_view(), name='admission-list'),
    path('submit/', AdmissionSubmitView.as_view(), name='admission-submit'),
    path('check-stream/', StreamCheckView.as_view(), name='stream-check'),
    path('<int:pk>/', AdmissionDetailView.as_view(), name='admission-detail'),
]
