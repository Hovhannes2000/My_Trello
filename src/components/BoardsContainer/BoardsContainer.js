import BoardCard from '../BoardCard/BoardCard';
import './BoardsContainer.css';

const BoardsContainer = ({ boards }) => {
  return (
    <div className="boards-container">
      <h1 className="boards-container-title">Мои Доски</h1>
      <div className="boards-grid">
        {boards.map(board => (
          <BoardCard key={board.id} board={board} />
        ))}
      </div>
    </div>
  );
};

export default BoardsContainer;
