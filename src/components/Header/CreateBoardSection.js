import { useState } from 'react';
import { useMutation } from '../../hooks/useApi';

const CreateBoardSection = ({ onBoardCreated }) => {
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [showBoardInput, setShowBoardInput] = useState(false);
  const { mutate: createBoardMutation, loading } = useMutation('POST');

  const createBoard = async () => {
    if (newBoardTitle.trim() && !loading) {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        await createBoardMutation('/boards', {
          title: newBoardTitle.trim(),
          owner: user?.id || 1,
          members: []
        });
        setNewBoardTitle('');
        setShowBoardInput(false);
        onBoardCreated(); // Обновляем список досок
      } catch (error) {
        console.error('Ошибка при создании доски:', error);
        alert('Не удалось создать доску');
      }
    }
  };

  const handleCreateClick = () => {
    setShowBoardInput(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      createBoard();
    } else if (e.key === 'Escape') {
      setNewBoardTitle('');
      setShowBoardInput(false);
    }
  };

  const handleBlur = () => {
    if (newBoardTitle.trim()) {
      createBoard();
    } else {
      setShowBoardInput(false);
    }
  };

  return (
    <div className="create-board-section">
      {showBoardInput ? (
        <div className="input-wrapper">
          <input
            autoFocus
            type="text"
            className="board-input"
            placeholder="Введите название доски"
            value={newBoardTitle}
            onChange={(e) => setNewBoardTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            disabled={loading}
          />
        </div>
      ) : (
        <button className="create-board-btn" onClick={handleCreateClick}>
          + создать доску
        </button>
      )}
    </div>
  );
};

export default CreateBoardSection;
