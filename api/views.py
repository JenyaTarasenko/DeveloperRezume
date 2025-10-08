
from rest_framework.permissions import AllowAny
from django.shortcuts import render
from .serializers import ProjectsSerializer,ClassMassegeSerializer,ReviewSerializer
from rest_framework import generics,permissions
from .models import Projects,ClassMassege, Review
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
    #из за авторизации через токен нужно добавить это чтобы было разрешено 
    # всем пользователям оставлять сообщения 
    permission_classes = [AllowAny] 
      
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


# коментарий
class ReviewCreateView(generics.CreateAPIView):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)



# коментарий список
class ReviewListCreateView(generics.ListCreateAPIView):
    queryset = Review.objects.all().order_by("-created_at")
    serializer_class = ReviewSerializer
    
    

