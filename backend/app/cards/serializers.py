from rest_framework import serializers
from .models import Card
from columns.models import Column
from columns.serializers import ColumnSerializer
from users.serializers import UserSerializer

class CardSerializer(serializers.ModelSerializer):
    column = ColumnSerializer(read_only=True)
    column_id = serializers.PrimaryKeyRelatedField(
        source='column',
        queryset=Column.objects.all(),
        write_only=True
    )
    created_by = UserSerializer(read_only=True)
    assigned_to = UserSerializer(many=True, read_only=True)
    
    class Meta:
        model = Card
        fields = [
            'id', 'title', 'description', 'column', 'column_id', 'order', 
            'created_by', 'assigned_to', 'due_date', 'labels', 'created_at', 'updated_at'
        ]

class CardCreateSerializer(serializers.ModelSerializer):
    labels = serializers.JSONField(required=False, default=list)
    
    class Meta:
        model = Card
        fields = ['id', 'title', 'description', 'column', 'order', 'assigned_to', 'due_date', 'labels']
    
    def create(self, validated_data):
        assigned_to = validated_data.pop('assigned_to', [])
        card = Card.objects.create(**validated_data)
        
        if assigned_to:
            card.assigned_to.set(assigned_to)
        
        return card