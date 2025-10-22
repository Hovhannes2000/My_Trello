import Header from '../components/Header/Header';
import SideNav from '../components/SideNav/SideNav';
import BoardsContainer from '../components/BoardsContainer/BoardsContainer';
import './HomePage.css';

const HomePage = ({ boards, onAddBoard }) => {
  return (
    <div className="home-page">
      <Header onAddBoard={onAddBoard} />
      
      <main className="main-content">
        <SideNav />
        <BoardsContainer boards={boards} />
      </main>
    </div>
  );
};

export default HomePage;
