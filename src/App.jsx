import { useState } from 'react'
import ThemeContext from './context/ThemeContext'
import Body from './components/Body/Body'
import MyContext from './context/MyContext'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light')

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <MyContext>
        <Body />
      </MyContext>
    </ThemeContext.Provider>
  )
}

export default App
