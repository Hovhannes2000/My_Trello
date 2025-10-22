import './BoardCard.css';

const BoardCard = ({ board }) => {
  return (
    <div className="board-card">
      <h2 className="board-title">{board.title}</h2>
    </div>
  );
};

export default BoardCard;
