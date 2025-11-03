import React, { createContext, useContext, useState, useEffect } from 'react';

// Доступные цветовые схемы
export const colorSchemes = {
  default: {
    name: 'По умолчанию',
    colors: {
      primary: '#0079bf',
      primaryHover: '#026aa7',
      background: '#f8f9fa',
      surface: '#ffffff',
      textPrimary: '#172b4d',
      textSecondary: '#5e6c84',
      border: '#e1e4e8',
      shadow: 'rgba(0, 0, 0, 0.1)',
      success: '#61bd4f',
      warning: '#f2d600',
      danger: '#eb5a46'
    }
  },
  dark: {
    name: 'Темная',
    colors: {
      primary: '#172b4d',
      primaryHover: '#1c3d5f',
      background: '#1a1a1a',
      surface: '#2d2d2d',
      textPrimary: '#ffffff',
      textSecondary: '#b0b0b0',
      border: '#3d3d3d',
      shadow: 'rgba(0, 0, 0, 0.3)',
      success: '#49852e',
      warning: '#d9b51c',
      danger: '#b04632'
    }
  },
  green: {
    name: 'Зеленая',
    colors: {
      primary: '#5aac44',
      primaryHover: '#49852e',
      background: '#f0f8f0',
      surface: '#ffffff',
      textPrimary: '#1a3514',
      textSecondary: '#5e6c84',
      border: '#d1e7c8',
      shadow: 'rgba(90, 172, 68, 0.2)',
      success: '#5aac44',
      warning: '#f2d600',
      danger: '#eb5a46'
    }
  },
  purple: {
    name: 'Фиолетовая',
    colors: {
      primary: '#89609e',
      primaryHover: '#6d4c7c',
      background: '#f8f6fa',
      surface: '#ffffff',
      textPrimary: '#2d1a36',
      textSecondary: '#5e6c84',
      border: '#e0d8e5',
      shadow: 'rgba(137, 96, 158, 0.2)',
      success: '#61bd4f',
      warning: '#f2d600',
      danger: '#eb5a46'
    }
  }
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentScheme, setCurrentScheme] = useState('default');

  useEffect(() => {
    const savedScheme = localStorage.getItem('trello-color-scheme');
    if (savedScheme && colorSchemes[savedScheme]) {
      setCurrentScheme(savedScheme);
    }
  }, []);

  const changeColorScheme = (schemeName) => {
    if (colorSchemes[schemeName]) {
      setCurrentScheme(schemeName);
      localStorage.setItem('trello-color-scheme', schemeName);
    }
  };

  const value = {
    colorScheme: colorSchemes[currentScheme],
    currentSchemeName: currentScheme,
    changeColorScheme,
    availableSchemes: colorSchemes
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
