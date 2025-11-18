from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    THEME_CHOICES = [
        ('default', 'По умолчанию'),
        ('dark', 'Темная'),
        ('green', 'Зеленая'),
        ('purple', 'Фиолетовая'),
    ]
    
    theme = models.CharField(max_length=20, choices=THEME_CHOICES, default='default', verbose_name="Цветовая схема")
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True, verbose_name="Аватар")
    bio = models.TextField(blank=True, null=True, verbose_name="О себе")
    
    class Meta:
        verbose_name = "Пользователь"
        verbose_name_plural = "Пользователи"
        db_table = 'auth_user'
    
    def __str__(self):
        return self.username
