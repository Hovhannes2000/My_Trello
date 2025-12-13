import Header from '../components/Header/Header';
import SideNav from '../components/SideNav/SideNav';
import BoardsContainer from '../components/BoardsContainer/BoardsContainer';
import { useApi } from '../hooks/useApi';
import './HomePage.css';

const HomePage = () => {
  const { data: boardsData, loading, error, refetch } = useApi('/boards/');
  
  const boards = boardsData?.results || boardsData || [];

  const handleBoardUpdate = () => {
    refetch();
  };

  if (loading) return <div className="home-page">Загрузка досок...</div>;
  if (error) return <div className="home-page">Ошибка загрузки досок: {error}</div>;

  return (
    <div className="home-page">
      <Header onBoardCreated={handleBoardUpdate} />
      
      <main className="main-content">
        <SideNav />
        <BoardsContainer 
          boards={boards} 
          onBoardsUpdate={handleBoardUpdate} 
        />
      </main>
    </div>
  );
};

export default HomePage;
