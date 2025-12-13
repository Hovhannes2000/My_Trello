from rest_framework import viewsets, permissions, generics
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import Column
from .serializers import ColumnSerializer, ColumnCreateSerializer
from cards.models import Card
from cards.serializers import CardCreateSerializer
from boards.models import Board

class ColumnViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ColumnSerializer
    queryset = Column.objects.all()
    
    def get_queryset(self):
        user = self.request.user
        
        queryset = Column.objects.filter(
            board__in=Board.objects.filter(
                Q(owner=user) | Q(members__in=[user])
            )
        ).select_related('board')
        
        board_id = self.request.query_params.get('board')
        if board_id:
            try:
                board_id_int = int(board_id)
                board_exists = Board.objects.filter(
                    id=board_id_int
                ).filter(
                    Q(owner=user) | Q(members__in=[user])
                ).exists()
                
                if board_exists:
                    queryset = queryset.filter(board_id=board_id_int)
            except (ValueError, TypeError):
                pass
        
        queryset = queryset.order_by('order')
        
        return queryset
    
    def get_serializer_class(self):
        if self.action == 'create':
            return ColumnCreateSerializer
        return ColumnSerializer

    def perform_create(self, serializer):
        user = self.request.user
        board = serializer.validated_data.get('board')
        
        if not Board.objects.filter(
            id=board.id
        ).filter(
            Q(owner=user) | Q(members__in=[user])
        ).exists():
            raise PermissionDenied("У вас нет доступа к этой доске")
        
        super().perform_create(serializer)

class ColumnCardsListView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = CardCreateSerializer
    
    def get_queryset(self):
        column_id = self.kwargs['column_id']
        user = self.request.user
        
        column = get_object_or_404(
            Column.objects.filter(
                board__in=Board.objects.filter(
                    Q(owner=user) | Q(members__in=[user])
                )
            ),
            id=column_id
        )
        return Card.objects.filter(column=column).select_related('column', 'created_by').prefetch_related('assigned_to')
    
    def perform_create(self, serializer):
        column_id = self.kwargs['column_id']
        user = self.request.user
        
        column = get_object_or_404(
            Column.objects.filter(
                board__in=Board.objects.filter(
                    Q(owner=user) | Q(members__in=[user])
                )
            ),
            id=column_id
        )
        serializer.save(column=column, created_by=user)
