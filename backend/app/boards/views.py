from rest_framework import viewsets, permissions, generics
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import Board
from .serializers import BoardSerializer, BoardCreateSerializer
from columns.models import Column
from columns.serializers import ColumnCreateSerializer

class BoardViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = BoardSerializer
    queryset = Board.objects.all()
    
    def get_queryset(self):
        user = self.request.user
        return Board.objects.filter(
            Q(owner=user) | Q(members__in=[user])
        ).distinct().prefetch_related('owner', 'members')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return BoardCreateSerializer
        return BoardSerializer
    
    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class BoardColumnsListView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ColumnCreateSerializer
    
    def get_queryset(self):
        board_id = self.kwargs['board_id']
        user = self.request.user
        
        board = get_object_or_404(
            Board.objects.filter(
                Q(owner=user) | Q(members__in=[user])
            ),
            id=board_id
        )
        return Column.objects.filter(board=board).select_related('board')
    
    def perform_create(self, serializer):
        board_id = self.kwargs['board_id']
        user = self.request.user
        
        board = get_object_or_404(
            Board.objects.filter(
                Q(owner=user) | Q(members__in=[user])
            ),
            id=board_id
        )
        serializer.save(board=board)
