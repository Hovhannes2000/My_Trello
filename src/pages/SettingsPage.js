import { useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import './SettingsPage.css';

const SettingsPage = () => {
  const navigate = useNavigate();
  const { colorScheme, currentSchemeName, changeColorScheme, availableSchemes } = useTheme();

  return (
    <div className="settings-page">
      <header className="settings-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Назад
        </button>
        <h1 className="settings-title">Настройки</h1>
      </header>

      <div className="settings-content">
        <section className="settings-section">
          <h2 className="section-title">Цветовая схема</h2>
          <p className="section-description">
            Выберите цветовую тему для приложения
          </p>
          
          <div className="color-schemes-grid">
            {Object.entries(availableSchemes).map(([key, scheme]) => (
              <div 
                key={key}
                className={`color-scheme-card ${currentSchemeName === key ? 'active' : ''}`}
                onClick={() => changeColorScheme(key)}
              >
                <div 
                  className="color-preview"
                  style={{
                    background: `linear-gradient(135deg, ${scheme.colors.primary} 0%, ${scheme.colors.primaryHover} 50%, ${scheme.colors.background} 50%, ${scheme.colors.surface} 100%)`
                  }}
                >
                  <div className="checkmark">✓</div>
                </div>
                <div className="scheme-info">
                  <h3 className="scheme-name">{scheme.name}</h3>
                  <div className="color-dots">
                    <div 
                      className="color-dot" 
                      style={{ backgroundColor: scheme.colors.primary }}
                      title="Основной цвет"
                    ></div>
                    <div 
                      className="color-dot" 
                      style={{ backgroundColor: scheme.colors.background }}
                      title="Фон"
                    ></div>
                    <div 
                      className="color-dot" 
                      style={{ backgroundColor: scheme.colors.surface }}
                      title="Поверхность"
                    ></div>
                    <div 
                      className="color-dot" 
                      style={{ backgroundColor: scheme.colors.textPrimary }}
                      title="Текст"
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">Текущая схема</h2>
          <div className="current-scheme-display">
            <div className="color-legend">
              {Object.entries(colorScheme.colors).map(([name, color]) => (
                <div key={name} className="color-item">
                  <div 
                    className="color-swatch" 
                    style={{ backgroundColor: color }}
                  ></div>
                  <span className="color-name">{name}</span>
                  <span className="color-value">{color}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
