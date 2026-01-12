import { useState } from 'react';
import CardModal from '../CardModal/CardModal';
import './Card.css';

const Card = ({ card, onUpdate }) => {
  const [showModal, setShowModal] = useState(false);

  const handleDragStart = (e) => {
    e.dataTransfer.setData('cardId', card.id.toString());
    e.dataTransfer.setData('sourceColumnId', card.column?.toString() || card.columnId?.toString());
    e.dataTransfer.effectAllowed = 'move';
  };

  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    
    const date = new Date(dueDate);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Сегодня';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Завтра';
    } else {
      return date.toLocaleDateString('ru-RU');
    }
  };

  const dueDateFormatted = formatDueDate(card.due_date || card.dueDate);
  const isOverdue = (card.due_date || card.dueDate) && new Date(card.due_date || card.dueDate) < new Date();

  return (
    <>
      <div 
        className="card-item"
        onClick={() => setShowModal(true)}
        draggable
        onDragStart={handleDragStart}
      >
        {card.labels && card.labels.length > 0 && (
          <div className="card-labels">
            {card.labels.map((label, index) => (
              <span key={index} className={`label label-${label}`}>
                {label}
              </span>
            ))}
          </div>
        )}
        
        <h4 className="card-title">{card.title}</h4>
        
        {card.description && (
          <p className="card-description">{card.description}</p>
        )}
        
        {dueDateFormatted && (
          <div className={`card-due-date ${isOverdue ? 'overdue' : ''}`}>
            📅 {dueDateFormatted}
          </div>
        )}
      </div>

      {showModal && (
        <CardModal
          card={card}
          onClose={() => setShowModal(false)}
          onUpdate={onUpdate}
        />
      )}
    </>
  );
};

export default Card;
