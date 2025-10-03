from rest_framework import serializers
from .models import Projects, ClassMassege


# для проектов
class ProjectsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Projects
        fields = [
            'id',
            'name',
            'image_job',
            'description',
            'slug',
            'url',
        ]
        
        
# для формы
class ClassMassegeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClassMassege
        fields = '__all__'

