from rest_framework import serializers
from .models import Projects, ClassMassege, Review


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


# отзывы связанные с юзер
class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id', 'user', 'title', 'message', 'created_at']
        read_only_fields = ['user', 'created_at']
        
        
    # def create(self, validated_data):
    #     user = self.context['request'].user
    #     return Review.objects.create(user=user, **validated_data)