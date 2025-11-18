import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SettingsPage from './pages/SettingsPage';
import BoardPage from './pages/BoardPage';
import { useTheme } from './hooks/useTheme';
import AuthPage from './pages/AuthPage'
import './App.css';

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
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/board/:boardId" element={<BoardPage />} />
      </Routes>
    </div>
  );
};

export default App;
