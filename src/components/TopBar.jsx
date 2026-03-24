import { FiSun, FiMoon, FiBell } from 'react-icons/fi'
import { useTheme } from '../hooks'
import './TopBar.css'

export const TopBar = ({ title = 'Focus Life' }) => {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="topbar">
      <div className="topbar-title">
        <h2>{title}</h2>
      </div>

      <div className="topbar-actions">
        <button className="icon-action" title="Notificações">
          <FiBell size={20} />
          <span className="notification-badge">3</span>
        </button>

        <button
          className="icon-action"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Modo escuro' : 'Modo claro'}
        >
          {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
        </button>
      </div>
    </div>
  )
}
