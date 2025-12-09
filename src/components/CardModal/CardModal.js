import { useState, useEffect } from 'react';
import { useMutation } from '../../hooks/useApi';
import './CardModal.css';

const CardModal = ({ card, onClose, onUpdate }) => {
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description || '');
  const [dueDate, setDueDate] = useState(card.due_date || card.dueDate || '');
  const [labels, setLabels] = useState(card.labels || []);
  const { mutate: updateCard, loading: updating } = useMutation('PATCH');
  const { mutate: deleteCard } = useMutation('DELETE');

  const availableLabels = [
    { value: 'work', color: '#0079bf', name: 'Работа' },
    { value: 'urgent', color: '#eb5a46', name: 'Срочно' },
    { value: 'education', color: '#61bd4f', name: 'Обучение' },
    { value: 'deployment', color: '#f2d600', name: 'Деплой' },
    { value: 'personal', color: '#ff78cb', name: 'Личное' },
    { value: 'health', color: '#00c2e0', name: 'Здоровье' }
  ];

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Название карточки не может быть пустым');
      return;
    }

    try {
      await updateCard(`/cards/${card.id}`, {
        title: title.trim(),
        description: description.trim(),
        due_date: dueDate || null,
        labels
      });
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Ошибка при обновлении карточки:', error);
      alert('Не удалось обновить карточку');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Удалить эту карточку?')) return;

    try {
      await deleteCard(`/cards/${card.id}`);
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Ошибка при удалении карточки:', error);
      alert('Не удалось удалить карточку');
    }
  };

  const toggleLabel = (labelValue) => {
    setLabels(prev => 
      prev.includes(labelValue) 
        ? prev.filter(l => l !== labelValue)
        : [...prev, labelValue]
    );
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="card-modal">
        <div className="modal-header">
          <h2>Редактировать карточку</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          <div className="form-group">
            <label className="form-label">Название</label>
            <input
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Введите название карточки"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Описание</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Добавьте более подробное описание..."
              rows={4}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Метки</label>
            <div className="labels-container">
              {availableLabels.map(label => (
                <button
                  key={label.value}
                  type="button"
                  className={`label-option ${labels.includes(label.value) ? 'selected' : ''}`}
                  style={{ '--label-color': label.color }}
                  onClick={() => toggleLabel(label.value)}
                >
                  {label.name}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Срок выполнения</label>
            <input
              type="date"
              className="form-input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
            {dueDate && (
              <button 
                type="button"
                className="clear-date"
                onClick={() => setDueDate('')}
              >
                Удалить срок
              </button>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button 
            className="button-danger" 
            onClick={handleDelete}
            type="button"
          >
            Удалить карточку
          </button>
          <div className="action-buttons">
            <button 
              className="button-cancel" 
              onClick={onClose}
              type="button"
            >
              Отмена
            </button>
            <button 
              className="button-primary" 
              onClick={handleSave}
              disabled={updating || !title.trim()}
            >
              {updating ? 'Сохранение...' : 'Сохранить'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardModal;
