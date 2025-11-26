from django.db import models
from django.conf import settings
from columns.models import Column

class Card(models.Model):
    title = models.CharField(max_length=255, verbose_name="Название карточки")
    description = models.TextField(blank=True, null=True, verbose_name="Описание")
    column = models.ForeignKey(Column, on_delete=models.CASCADE, related_name='cards', verbose_name="Колонка")
    order = models.PositiveIntegerField(default=0, verbose_name="Порядок в колонке")
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="created_cards", verbose_name="Создатель")
    assigned_to = models.ManyToManyField(
        settings.AUTH_USER_MODEL, 
        blank=True,
        related_name="assigned_cards", 
        verbose_name="Исполнители"
    )
    
    due_date = models.DateTimeField(null=True, blank=True, verbose_name="Срок выполнения")
    labels = models.JSONField(
        default=list,
        blank=True,
        null=True,
        verbose_name="Метки"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Дата обновления")
    
    class Meta:
        verbose_name = "Карточка"
        verbose_name_plural = "Карточки"
        ordering = ['order']
        constraints = [
            models.UniqueConstraint(fields=['column', 'order'], name='unique_card_order_per_column')
        ]
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        if self.order == 0:
            last_order = Card.objects.filter(column=self.column).aggregate(models.Max('order'))['order__max'] or 0
            self.order = last_order + 1
        super().save(*args, **kwargs)
