from rest_framework import viewsets, permissions
from django.db.models import Q
from django.core.exceptions import PermissionDenied
from .models import Card
from .serializers import CardSerializer, CardCreateSerializer
from boards.models import Board
from columns.models import Column

class CardViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = CardSerializer
    queryset = Card.objects.all()
    
    def get_queryset(self):
        user = self.request.user
        
        queryset = Card.objects.filter(
            column__board__in=Board.objects.filter(
                Q(owner=user) | Q(members__in=[user])
            )
        ).select_related('column', 'created_by').prefetch_related('assigned_to')
        
        column_id = self.request.query_params.get('column')
        if column_id:
            try:
                column_id_int = int(column_id)
                column_exists = Column.objects.filter(
                    id=column_id_int,
                    board__in=Board.objects.filter(
                        Q(owner=user) | Q(members__in=[user])
                    )
                ).exists()
                
                if column_exists:
                    queryset = queryset.filter(column_id=column_id_int)
            except (ValueError, TypeError):
                pass
        
        return queryset
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CardCreateSerializer
        return CardSerializer

    def perform_create(self, serializer):
        user = self.request.user
        column = serializer.validated_data.get('column')
        
        if not Board.objects.filter(
            id=column.board.id
        ).filter(
            Q(owner=user) | Q(members__in=[user])
        ).exists():
            raise PermissionDenied("У вас нет доступа к этой доске")
        
        serializer.save(created_by=user)
