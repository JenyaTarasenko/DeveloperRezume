from django.contrib import admin

from django.contrib import admin
from .models import Projects,ClassMassege



@admin.register(Projects)
class StudioMarsAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'description', 'image_job', 'url')
    search_fields = ('name', 'description')
    # для автоматического слага важноо
    prepopulated_fields = {"slug": ("name",)}


@admin.register(ClassMassege)
class StudioMarsAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "question")