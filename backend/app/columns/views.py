from rest_framework import viewsets, permissions, generics
from django.shortcuts import get_object_or_404
from .models import Column
from .serializers import ColumnSerializer, ColumnCreateSerializer
from cards.models import Card
from cards.serializers import CardCreateSerializer

class ColumnViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Column.objects.all().select_related('board')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return ColumnCreateSerializer
        return ColumnSerializer

class ColumnCardsListView(generics.ListCreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = CardCreateSerializer
    
    def get_queryset(self):
        column_id = self.kwargs['column_id']
        return Card.objects.filter(column_id=column_id).select_related('column', 'created_by').prefetch_related('assigned_to')
    
    def perform_create(self, serializer):
        column_id = self.kwargs['column_id']
        column = get_object_or_404(Column, id=column_id)
        serializer.save(column=column)
