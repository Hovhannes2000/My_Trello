import { useState } from 'react';

const CreateBoardSection = ({ onAddBoard }) => {
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [showBoardInput, setShowBoardInput] = useState(false);

  const createBoard = () => {
    if (newBoardTitle.trim()) {
      const newBoard = {
        id: Date.now(),
        title: newBoardTitle
      };
      onAddBoard(newBoard);
      setNewBoardTitle('');
      setShowBoardInput(false);
    }
  };

  const handleCreateClick = () => {
    setShowBoardInput(true);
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
            onKeyDown={(e) => e.key === 'Enter' && createBoard()}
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
