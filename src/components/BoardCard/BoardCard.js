import { useNavigate } from 'react-router-dom';
import { useMutation } from '../../hooks/useApi';
import './BoardCard.css';

const BoardCard = ({ board, onBoardDeleted }) => {
  const navigate = useNavigate();
  const { mutate: deleteBoard, loading } = useMutation('DELETE');

  const handleCardClick = () => {
    navigate(`/board/${board.id}`);
  };

  const handleDeleteClick = async (e) => {
    e.stopPropagation();
    
    if (window.confirm(`Вы уверены, что хотите удалить доску "${board.title}"?`) && !loading) {
      try {
        await deleteBoard(`/boards/${board.id}`);
        onBoardDeleted();
      } catch (error) {
        console.error('Ошибка при удалении доски:', error);
        alert('Не удалось удалить доску');
      }
    }
  };

  return (
    <div className="board-card" onClick={handleCardClick}>
      <div className="board-content">
        <h2 className="board-title">{board.title}</h2>
        <button 
          className="delete-board-btn"
          onClick={handleDeleteClick}
          title="Удалить доску"
          disabled={loading}
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default BoardCard;
