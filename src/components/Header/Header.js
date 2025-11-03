import CreateBoardSection from './CreateBoardSection';
import SearchSection from './SearchSection';
import UserInfo from '../UserInfo/UserInfo';
import './Header.css';

const Header = ({ onBoardCreated }) => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="app-title">My Trello</h1>
        <CreateBoardSection onBoardCreated={onBoardCreated} />
      </div>

      <div className="header-right">
        <SearchSection />
        <UserInfo />
      </div>
    </header>
  );
};

export default Header;
