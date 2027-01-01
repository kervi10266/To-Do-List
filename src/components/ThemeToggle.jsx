function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
      aria-pressed={dark}
    >
      <span aria-hidden="true">{dark ? '☾' : '☀'}</span>
      <span>{dark ? 'Dark' : 'Light'} mode</span>
    </button>
  )
}

export default ThemeToggle
