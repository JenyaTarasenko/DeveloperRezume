from django.contrib import admin

from django.contrib import admin
from .models import Projects,ClassMassege,Review



@admin.register(Projects)
class ProjectsAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'description', 'image_job', 'url')
    search_fields = ('name', 'description')
    # для автоматического слага важноо
    prepopulated_fields = {"slug": ("name",)}


@admin.register(ClassMassege)
class ClassMassegeAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "question")
    
    
@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("title", "title")