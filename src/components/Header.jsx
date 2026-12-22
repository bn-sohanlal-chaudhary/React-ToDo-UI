// README-RULE: Header
import ThemeSwitcher from './ThemeSwitcher.jsx'
import './Header.css'

function Header({ theme, onThemeChange }) {
  return (
    <header className="todo-header">
      <div className="todo-header-content">
        <h1 className="todo-title">My Daily Tasks</h1>
        <ThemeSwitcher theme={theme} onThemeChange={onThemeChange} />
      </div>
    </header>
  )
}

export default Header
