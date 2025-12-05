from rest_framework import serializers
from .models import Column
from boards.serializers import BoardSerializer

class ColumnSerializer(serializers.ModelSerializer):
    board = BoardSerializer(read_only=True)
    
    class Meta:
        model = Column
        fields = ['id', 'title', 'board', 'order', 'created_at', 'updated_at']

class ColumnCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Column
        fields = ['id', 'title', 'board', 'order']
