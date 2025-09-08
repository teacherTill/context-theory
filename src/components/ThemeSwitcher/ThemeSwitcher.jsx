import ThemeContext from '../../context/ThemeContext'
import { useContext } from 'react'

const ThemeSwitcher = () => {
  const { theme, setTheme } = useContext(ThemeContext)

  const switchTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className={theme === 'light' ? 'light-theme' : 'dark-theme'}>
      <h1>{theme}</h1>
      <button onClick={switchTheme}>Сменить тему</button>
    </div>
  )
}

export default ThemeSwitcher
