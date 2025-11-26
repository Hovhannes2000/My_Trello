from rest_framework import viewsets, permissions, generics
from django.shortcuts import get_object_or_404
from .models import Board
from .serializers import BoardSerializer, BoardCreateSerializer
from columns.models import Column
from columns.serializers import ColumnCreateSerializer

class BoardViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Board.objects.all().prefetch_related('owner', 'members')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return BoardCreateSerializer
        return BoardSerializer

class BoardColumnsListView(generics.ListCreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = ColumnCreateSerializer
    
    def get_queryset(self):
        board_id = self.kwargs['board_id']
        return Column.objects.filter(board_id=board_id).select_related('board')
    
    def perform_create(self, serializer):
        board_id = self.kwargs['board_id']
        board = get_object_or_404(Board, id=board_id)
        serializer.save(board=board)
