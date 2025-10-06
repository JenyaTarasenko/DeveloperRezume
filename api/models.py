from django.db import models
from django.utils.text import slugify
from django.contrib.auth.models import User



# все проекты 
class Projects(models.Model):
    # название проекта
    name = models.CharField("Название проекта", max_length=200)
    # краткое описание проекта
    description = models.TextField("Описание проекта", blank=True)
    # краткие шаги описания  картинка
    image_job = models.ImageField(upload_to='image-studio/')
    #   урл проекта
    slug = models.SlugField(unique=True, blank=True)
    #   урл проекта
    url = models.URLField("URL", max_length=500, blank=True, null=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
    
    
    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name = "Проект Jenya Tarasenko"
        verbose_name_plural = "Проект Jenya Tarasenko"



# форма связанная с моделью
class ClassMassege(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    question = models.TextField()
    
    
    def __str__(self):
        return f"{self.name} - {self.email}"
    
    



# модель отзывов после регистрации
class Review(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.title}"
