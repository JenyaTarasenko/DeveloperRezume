

from django.shortcuts import render
from .serializers import ProjectsSerializer,ClassMassegeSerializer
from rest_framework import generics
from .models import Projects,ClassMassege
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.generics import RetrieveAPIView
from django.core.mail import send_mail
from rest_framework import status

# список всех проектов
class ProjectsListAPIView(generics.ListAPIView):
    queryset = Projects.objects.all()
    serializer_class = ProjectsSerializer

# детальная страница проекта
# class ProjectsListDetailView(APIView):
#     def get(self, request, slug):
#         project = get_object_or_404(Projects, slug=slug)
#         serializer =  ProjectsSerializer(project, context={'request': request})
#         return Response(serializer.data)


# детальная 
class ProjectsListDetailView(RetrieveAPIView):
    queryset = Projects.objects.all()
    serializer_class = ProjectsSerializer
    lookup_field = 'slug'
    
# форма
# class ClassMassegeCreateView(generics.CreateAPIView):
#     queryset = ClassMassege.objects.all()
#     serializer_class = ClassMassegeSerializer

class ContactMessageView(APIView):
       def post(self, request):
        serializer = ClassMassegeSerializer(data=request.data)
        if serializer.is_valid():
            # Сохраняем сообщение в базу
            serializer.save()

            # Отправка письма на почту
            send_mail(
                subject=f"Новое сообщение от {serializer.validated_data['name']}",
                message=serializer.validated_data['question'],
                from_email=serializer.validated_data['email'],  # можно ставить DEFAULT_FROM_EMAIL
                recipient_list=["marswebstudio7@gmail.com"],  # сюда придет письмо
            )

            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return

    
    

