import { useState, useRef, useEffect } from 'react';
import './UserInfo.css';

const UserInfo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleEditProfile = () => {
    console.log('Редактировать профиль');
    setIsMenuOpen(false);
  };

  const handleSettings = () => {
    console.log('Настройки');
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    console.log('Выйти');
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="user-info-container" ref={menuRef}>
      <div className="user-info" onClick={toggleMenu}>
        <div className="avatar">ИИ</div>
        <span className="username">Иванов Иван</span>
      </div>

      {isMenuOpen && (
        <div className="user-menu-simple">
          <button className="menu-item-simple" onClick={handleEditProfile}>
            Редактировать профиль
          </button>
          <button className="menu-item-simple" onClick={handleSettings}>
            Настройки
          </button>
          <button className="menu-item-simple" onClick={handleLogout}>
            Выйти
          </button>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
