// README-RULE: ThemeSwitcher
import './ThemeSwitcher.css'

const themes = ['light', 'dark', 'ocean', 'sunset', 'forest']

function ThemeSwitcher({ theme, onThemeChange }) {
  return (
    <nav className="todo-theme-switcher" aria-label="Color themes">
      {themes.map((themeName) => (
        <button
          key={themeName}
          aria-label={`Switch to ${themeName[0].toUpperCase()}${themeName.slice(1)} theme`}
          aria-pressed={theme === themeName}
          className="todo-theme-button"
          data-theme={themeName}
          onClick={() => onThemeChange(themeName)}
          type="button"
        />
      ))}
    </nav>
  )
}

export default ThemeSwitcher
