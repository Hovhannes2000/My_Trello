import BoardCard from '../BoardCard/BoardCard';
import './BoardsContainer.css';

const BoardsContainer = ({ boards, onBoardsUpdate }) => {
  if (!boards || boards.length === 0) {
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
        {boards.map(board => (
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
