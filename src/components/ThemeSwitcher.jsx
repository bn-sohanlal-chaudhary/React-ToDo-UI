// README-RULE: ThemeSwitcher
import './ThemeSwitcher.css'

const themes = ['light', 'dark', 'ocean', 'sunset', 'forest']

function ThemeSwitcher({ theme, onThemeChange }) {
  function handleThemeChange(event) {
    onThemeChange(event.currentTarget.dataset.theme)
  }

  return (
    <div className="todo-theme-switcher" role="group" aria-label="Color theme">
      {themes.map((themeName) => (
        <button
          className={`todo-theme-dot todo-theme-dot-${themeName}`}
          key={themeName}
          type="button"
          data-theme={themeName}
          aria-label={`Switch to ${themeName[0].toUpperCase()}${themeName.slice(1)} theme`}
          aria-pressed={theme === themeName}
          onClick={handleThemeChange}
        />
      ))}
    </div>
  )
}

export default ThemeSwitcher
