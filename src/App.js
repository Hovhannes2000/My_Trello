import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SettingsPage from './pages/SettingsPage';
import BoardPage from './pages/BoardPage';
import { useAuth } from './hooks/useApi';
import { useTheme } from './hooks/useTheme';
import AuthPage from './pages/AuthPage'
import { useEffect, useState } from 'react';
import './App.css';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsChecking(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (isChecking) {
    return <div className="app">Проверка авторизации...</div>;
  }

  return user ? children : <Navigate to="/auth" />;
};

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsChecking(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (isChecking) {
    return <div className="app">Проверка авторизации...</div>;
  }

  return !user ? children : <Navigate to="/" />;
};

const App = () => {
  const { colorScheme } = useTheme();

  return (
    <div 
      className="app"
      style={{
        '--primary-color': colorScheme.colors.primary,
        '--primary-hover': colorScheme.colors.primaryHover,
        '--background-color': colorScheme.colors.background,
        '--surface-color': colorScheme.colors.surface,
        '--text-primary': colorScheme.colors.textPrimary,
        '--text-secondary': colorScheme.colors.textSecondary,
        '--border-color': colorScheme.colors.border,
        '--shadow-color': colorScheme.colors.shadow,
        '--success-color': colorScheme.colors.success,
        '--warning-color': colorScheme.colors.warning,
        '--danger-color': colorScheme.colors.danger
      }}
    >
      <Routes>
        <Route path="/auth" element={
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        } />
        <Route path="/" element={
          <PrivateRoute>
            <HomePage />
          </PrivateRoute>
        } />
        <Route path="/settings" element={
          <PrivateRoute>
            <SettingsPage />
          </PrivateRoute>
        } />
        <Route path="/board/:boardId" element={
          <PrivateRoute>
            <BoardPage />
          </PrivateRoute>
        } />
      </Routes>
    </div>
  );
};

export default App;
