from django.db import models
from django.conf import settings

class Board(models.Model):
    title = models.CharField(max_length=255, verbose_name="Название доски")
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="boards", verbose_name="Владелец")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Дата обновления")
    members = models.ManyToManyField(settings.AUTH_USER_MODEL, related_name="shared_boards", blank=True, verbose_name="Участники")
    
    class Meta:
        verbose_name = "Доска"
        verbose_name_plural = "Доски"
        ordering = ['-created_at']
        constraints = [
            models.UniqueConstraint(fields=['owner', 'title'], name='unique_board_title_per_owner')
        ]
    
    def __str__(self):
        return self.title
