from rest_framework import viewsets, permissions
from .models import Card
from .serializers import CardSerializer, CardCreateSerializer

class CardViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Card.objects.all().select_related('column', 'created_by').prefetch_related('assigned_to')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CardCreateSerializer
        return CardSerializer
