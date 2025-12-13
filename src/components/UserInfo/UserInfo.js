import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useApi';
import './UserInfo.css';

const UserInfo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleEditProfile = () => {
    console.log('Редактировать профиль');
    setIsMenuOpen(false);
  };

  const handleSettings = () => {
    navigate('/settings');
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate(`/auth`);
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

  const getInitials = () => {
    if (!user) return '??';
    const firstName = user.first_name || '';
    const lastName = user.last_name || '';
    if (firstName || lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || user.username.charAt(0).toUpperCase();
    }
    return user.username.charAt(0).toUpperCase();
  };

  const getDisplayName = () => {
    if (!user) return 'Гость';
    if (user.first_name || user.last_name) {
      return `${user.first_name || ''} ${user.last_name || ''}`.trim();
    }
    return user.username;
  };

  return (
    <div className="user-info-container" ref={menuRef}>
      <div className="user-info" onClick={toggleMenu}>
        <div className="avatar">{getInitials()}</div>
        <span className="username">{getDisplayName()}</span>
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
