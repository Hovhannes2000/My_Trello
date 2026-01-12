import { useState, useRef } from 'react';
import Card from '../Card/Card';
import { useMutation } from '../../hooks/useApi';
import './Column.css';

const Column = ({ column, cards, onUpdate, onDelete }) => {
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [columnTitle, setColumnTitle] = useState(column.title);
  const titleInputRef = useRef(null);
  
  const { mutate: createCard, loading: creatingCard } = useMutation('POST');
  const { mutate: updateCard } = useMutation('PATCH');
  const { mutate: updateColumn } = useMutation('PATCH');

  const handleCreateCard = async () => {
    if (!newCardTitle.trim()) return;

    try {
      await createCard('/cards', {
        title: newCardTitle.trim(),
        description: '',
        column: column.id,
        order: cards.length + 1,
        assigned_to: [],
        labels: [],
        due_date: null
      });
      setNewCardTitle('');
      setShowAddCard(false);
      onUpdate();
    } catch (error) {
      console.error('Ошибка при создании карточки:', error);
      alert(`Не удалось создать карточку: ${error.message}`);
    }
  };

  const handleTitleClick = () => {
    setIsEditingTitle(true);
    setTimeout(() => {
      if (titleInputRef.current) {
        titleInputRef.current.focus();
        titleInputRef.current.select();
      }
    }, 0);
  };

  const handleTitleChange = (e) => {
    setColumnTitle(e.target.value);
  };

  const handleTitleSave = async () => {
    if (!columnTitle.trim()) {
      setColumnTitle(column.title);
      setIsEditingTitle(false);
      return;
    }

    if (columnTitle === column.title) {
      setIsEditingTitle(false);
      return;
    }

    try {
      await updateColumn(`/columns/${column.id}/`, {
        title: columnTitle.trim()
      });
      setIsEditingTitle(false);
      onUpdate();
    } catch (error) {
      console.error('Ошибка при обновлении названия колонки:', error);
      alert('Не удалось обновить название колонки');
      setColumnTitle(column.title);
      setIsEditingTitle(false);
    }
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleTitleSave();
    } else if (e.key === 'Escape') {
      setColumnTitle(column.title);
      setIsEditingTitle(false);
    }
  };

  const handleTitleBlur = () => {
    handleTitleSave();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const cardId = parseInt(e.dataTransfer.getData('cardId'));
    const sourceColumnId = parseInt(e.dataTransfer.getData('sourceColumnId'));

    if (sourceColumnId === column.id) return;

    try {
      const maxOrder = cards.length > 0 
        ? Math.max(...cards.map(c => c.order || 0))
        : 0;
      const newOrder = maxOrder + 1;
      
      await updateCard(`/cards/${cardId}/`, { 
        column_id: column.id,
        order: newOrder
      });     
      onUpdate();
    } catch (error) {
      console.error('Ошибка при перемещении карточки:', error);
      alert(`Не удалось переместить карточку: ${error.message}`);
    }
  };

  const sortedCards = cards.sort((a, b) => a.order - b.order);

  return (
    <div 
      className={`column ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        {isEditingTitle ? (
          <input
            ref={titleInputRef}
            type="text"
            className="column-title-input"
            value={columnTitle}
            onChange={handleTitleChange}
            onKeyDown={handleTitleKeyDown}
            onBlur={handleTitleBlur}
            placeholder="Введите название колонки"
          />
        ) : (
          <h3 
            className="column-title"
            onClick={handleTitleClick}
            title="Кликните для редактирования"
          >
            {column.title}
          </h3>
        )}
        <div className="column-actions">
          <span className="cards-count">{sortedCards.length}</span>
          <button 
            className="column-delete-btn"
            onClick={() => onDelete(column.id)}
            title="Удалить колонку"
          >
            ×
          </button>
        </div>
      </div>
      
      <div className="cards-list">
        {sortedCards.map(card => (
          <Card
            key={card.id}
            card={card}
            onUpdate={onUpdate}
          />
        ))}
        
        {showAddCard ? (
          <div className="add-card-input">
            <textarea
              autoFocus
              placeholder="Введите название карточки"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleCreateCard();
                }
                if (e.key === 'Escape') {
                  setShowAddCard(false);
                  setNewCardTitle('');
                }
              }}
              disabled={creatingCard}
              rows={3}
            />
            <div className="add-card-actions">
              <button 
                className="button-primary" 
                onClick={handleCreateCard}
                disabled={creatingCard}
              >
                {creatingCard ? 'Добавление...' : 'Добавить'}
              </button>
              <button 
                className="button-cancel"
                onClick={() => {
                  setShowAddCard(false);
                  setNewCardTitle('');
                }}
              >
                ×
              </button>
            </div>
          </div>
        ) : (
          <button 
            className="add-card-btn"
            onClick={() => setShowAddCard(true)}
          >
            + Добавить карточку
          </button>
        )}
      </div>
    </div>
  );
};

export default Column;