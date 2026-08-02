from rest_framework import serializers
from .models import AdmissionApplication, SubjectMark, StreamResult
from schools.serializers import SchoolSerializer, SubjectSerializer
from accounts.serializers import UserSerializer

class SubjectMarkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubjectMark
        fields = ['id', 'subject', 'full_marks', 'marks_obtained']

class StreamResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = StreamResult
        fields = '__all__'

class AdmissionApplicationSerializer(serializers.ModelSerializer):
    marks = SubjectMarkSerializer(many=True, read_only=True)
    result = StreamResultSerializer(read_only=True)

    class Meta:
        model = AdmissionApplication
        fields = ['id', 'student', 'school', 'academic_year', 'status', 'created_at', 'marks', 'result']
        read_only_fields = ['student', 'status']

class AdmissionDetailSerializer(serializers.ModelSerializer):
    student = UserSerializer(read_only=True)
    school = SchoolSerializer(read_only=True)
    marks = SubjectMarkSerializer(many=True, read_only=True)
    result = StreamResultSerializer(read_only=True)

    class Meta:
        model = AdmissionApplication
        fields = '__all__'

class AdmissionSubmitSerializer(serializers.Serializer):
    school_id = serializers.IntegerField()
    academic_year = serializers.CharField(max_length=9)
    admit_card_number = serializers.CharField(max_length=50)
    roll_number = serializers.CharField(max_length=50)
    marks = serializers.ListField(
        child=serializers.DictField()
    )

    def validate_marks(self, value):
        if not value:
            raise serializers.ValidationError("Marks are required.")
        for mark in value:
            if 'subject_id' not in mark or 'marks_obtained' not in mark:
                raise serializers.ValidationError("Each mark must have subject_id and marks_obtained.")
        return value
