from django.core.management.base import BaseCommand
from schools.models import Subject

class Command(BaseCommand):
    help = 'Seed default subjects'

    def handle(self, *args, **kwargs):
        subjects = [
            {'name': 'First Language (Bengali)', 'name_bn': 'প্রথম ভাষা (বাংলা)', 'is_default': True},
            {'name': 'English', 'name_bn': 'ইংরেজি', 'is_default': True},
            {'name': 'Mathematics', 'name_bn': 'গণিত', 'is_default': True},
            {'name': 'Physical Science', 'name_bn': 'ভৌতবিজ্ঞান', 'is_default': True},
            {'name': 'Life Science', 'name_bn': 'জীবনবিজ্ঞান', 'is_default': True},
            {'name': 'History', 'name_bn': 'ইতিহাস', 'is_default': True},
            {'name': 'Geography', 'name_bn': 'ভূগোল', 'is_default': True},
            {'name': 'Optional Subject', 'name_bn': 'ঐচ্ছিক বিষয়', 'is_default': True},
        ]

        for sub_data in subjects:
            Subject.objects.get_or_create(name=sub_data['name'], defaults=sub_data)
        
        self.stdout.write(self.style.SUCCESS('Successfully seeded default subjects.'))
