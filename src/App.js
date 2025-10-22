import { useState } from 'react';
import HomePage from './pages/HomePage';
import './App.css';

const App = () => {
  const [boards, setBoards] = useState([
    { id: 1, title: 'Название Доски 1' },
    { id: 2, title: 'Название Доски 2' }
  ]);

  const addBoard = (newBoard) => {
    setBoards([...boards, newBoard]);
  };

  return (
    <div className="app">
      <HomePage boards={boards} onAddBoard={addBoard} />
    </div>
  );
};

export default App;
