import BoardCard from '../BoardCard/BoardCard';
import './BoardsContainer.css';

const BoardsContainer = ({ boards, onBoardsUpdate }) => {
  const boardsArray = Array.isArray(boards) ? boards : [];

  if (!boardsArray || boardsArray.length === 0) {
    return (
      <div className="boards-container">
        <h1 className="boards-container-title">Мои Доски</h1>
        <p className="no-boards-message">Пока нет досок. Создайте первую!</p>
      </div>
    );
  }

  return (
    <div className="boards-container">
      <h1 className="boards-container-title">Мои Доски</h1>
      <div className="boards-grid">
        {boardsArray.map(board => (
          <BoardCard 
            key={board.id} 
            board={board} 
            onBoardDeleted={onBoardsUpdate}
          />
        ))}
      </div>
    </div>
  );
};

export default BoardsContainer;
