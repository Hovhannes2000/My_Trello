import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import './BoardPage.css';

const BoardPage = () => {
  const { boardId } = useParams();
  const navigate = useNavigate();
  
  const { data: board, loading: boardLoading, error: boardError } = useApi(`/boards/${boardId}`);

  if (boardLoading) return <div className="board-page">Загрузка доски...</div>;
  if (boardError) return <div className="board-page">Ошибка загрузки доски: {boardError}</div>;
  if (!board) return <div className="board-page">Доска не найдена</div>;

  return (
    <div className="board-page">
      <header className="board-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Назад к доскам
        </button>
        <h1 className="board-title">{board.title}</h1>
      </header>

      <div className="board-content">
        <div className="board-placeholder">
          <p>Страница доски "{board.title}"</p>
          <p>Здесь будут колонки и карточки</p>
        </div>
      </div>
    </div>
  );
};

export default BoardPage;