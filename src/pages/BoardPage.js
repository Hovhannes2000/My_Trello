import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi, useMutation } from '../hooks/useApi';
import Column from '../components/Column/Column';
import './BoardPage.css';

const BoardPage = () => {
  const { boardId } = useParams();
  const navigate = useNavigate();
  
  const { data: board, loading: boardLoading, error: boardError } = useApi(`/boards/${boardId}`);
  const { data: columns, refetch: refetchColumns } = useApi(`/columns?boardId=${boardId}&_sort=order`);
  const { data: cards, refetch: refetchCards } = useApi('/cards');

  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState('');
  const { mutate: createColumn, loading: creatingColumn } = useMutation('POST');
  const { mutate: deleteColumn } = useMutation('DELETE');

  const refreshData = () => {
    refetchColumns();
    refetchCards();
  };

  const handleCreateColumn = async () => {
    if (!newColumnTitle.trim()) return;

    try {
      await createColumn('/columns', {
        title: newColumnTitle.trim(),
        boardId: parseInt(boardId),
        order: columns ? columns.length + 1 : 1
      });
      setNewColumnTitle('');
      setShowAddColumn(false);
      refreshData();
    } catch (error) {
      console.error('Ошибка при создании колонки:', error);
      alert('Не удалось создать колонку');
    }
  };

  const handleDeleteColumn = async (columnId) => {
    if (!window.confirm('Удалить колонку и все карточки в ней?')) return;

    try {
      // Сначала удаляем все карточки в колонке
      const columnCards = cards?.filter(card => card.columnId === columnId) || [];
      for (const card of columnCards) {
        await deleteColumn(`/cards/${card.id}`);
      }
      
      // Затем удаляем саму колонку
      await deleteColumn(`/columns/${columnId}`);
      refreshData();
    } catch (error) {
      console.error('Ошибка при удалении колонки:', error);
      alert('Не удалось удалить колонку');
    }
  };

  if (boardLoading) return <div className="board-page">Загрузка доски...</div>;
  if (boardError) return <div className="board-page">Ошибка загрузки доски: {boardError}</div>;
  if (!board) return <div className="board-page">Доска не найдена</div>;

  return (
    <div className="board-page">
      <header className="board-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Назад к доскам
        </button>
        <h1 className="board-title">{board.title}</h1>
      </header>

      <div className="board-page-content">
        <div className="columns-container">
          {columns && columns
            .sort((a, b) => a.order - b.order)
            .map(column => (
              <Column
                key={column.id}
                column={column}
                cards={cards?.filter(card => card.columnId === column.id) || []}
                onUpdate={refreshData}
                onDelete={handleDeleteColumn}
              />
            ))}
          
          <div className="add-column-section">
            {showAddColumn ? (
              <div className="add-column-input">
                <input
                  autoFocus
                  type="text"
                  placeholder="Введите название колонки"
                  value={newColumnTitle}
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreateColumn();
                    if (e.key === 'Escape') {
                      setShowAddColumn(false);
                      setNewColumnTitle('');
                    }
                  }}
                  disabled={creatingColumn}
                />
                <div className="add-column-actions">
                  <button 
                    className="button-primary" 
                    onClick={handleCreateColumn}
                    disabled={creatingColumn}
                  >
                    {creatingColumn ? 'Добавление...' : 'Добавить'}
                  </button>
                  <button 
                    className="button-cancel"
                    onClick={() => {
                      setShowAddColumn(false);
                      setNewColumnTitle('');
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ) : (
              <button 
                className="add-column-btn"
                onClick={() => setShowAddColumn(true)}
              >
                + Добавить колонку
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardPage;