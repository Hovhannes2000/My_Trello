import CreateBoardSection from './CreateBoardSection';
import SearchSection from './SearchSection';
import UserInfo from '../UserInfo/UserInfo';
import './Header.css';

const Header = ({ onAddBoard }) => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="app-title">My Trello</h1>
        <CreateBoardSection onAddBoard={onAddBoard} />
      </div>

      <div className="header-right">
        <SearchSection />
        <UserInfo />
      </div>
    </header>
  );
};

export default Header;
