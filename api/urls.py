from django.contrib import admin
from django.urls import path, include
from .views import ProjectsListAPIView, ProjectsListDetailView, ContactMessageView, ReviewCreateView, ReviewListCreateView
app_name = 'api'

urlpatterns = [
   #список проектов
   path('projects/', ProjectsListAPIView.as_view(), name='project-list'),
   #детальная страница проектов
   path('projects/<slug:slug>/', ProjectsListDetailView.as_view(), name='project-detail'),
   #форма связанная с моделью 
   # path('contact/', ClassMassegeCreateView.as_view(), name='contact')
   
   #форма связанная с почтой 
   path('contact/', ContactMessageView.as_view(), name='contact'),
   
   #отзывы юзеров
   path("create/", ReviewCreateView.as_view(), name="review-create"),
   
   #список всех отзывов
   path("review-list/", ReviewListCreateView.as_view(), name="review-list"),
] 