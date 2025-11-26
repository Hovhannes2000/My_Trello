from django.db import models
from boards.models import Board

class Column(models.Model):
    title = models.CharField(max_length=255, verbose_name="Название колонки")
    board = models.ForeignKey(Board, on_delete=models.CASCADE, related_name='columns', verbose_name="Доска")
    order = models.PositiveIntegerField(default=0, verbose_name="Порядок")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Дата обновления")
    
    class Meta:
        verbose_name = "Колонка"
        verbose_name_plural = "Колонки"
        ordering = ['order']
        constraints = [
            models.UniqueConstraint(fields=['board', 'order'], name='unique_column_order_per_board')
        ]
    
    def __str__(self):
        return f"{self.board.title} - {self.title}"
    
    def save(self, *args, **kwargs):
        if self.order == 0:
            last_order = Column.objects.filter(board=self.board).aggregate(models.Max('order'))['order__max'] or 0
            self.order = last_order + 1
        super().save(*args, **kwargs)
