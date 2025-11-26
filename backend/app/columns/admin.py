from django.contrib import admin
from .models import Column

@admin.register(Column)
class ColumnAdmin(admin.ModelAdmin):
    list_display = ['title', 'board', 'order', 'created_at']
    list_filter = ['board', 'created_at']
    search_fields = ['title', 'board__title']
