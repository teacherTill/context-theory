import { createContext, useState } from 'react'

export const CounterContext = createContext(null)

const MyContext = ({ children }) => {
  const [count, setCount] = useState(0)

  const increaseCount = () => {
    setCount(count + 1)
  }
  const decreaseCount = () => {
    setCount(count - 1)
  }

  return (
    <CounterContext.Provider value={{ count, increaseCount, decreaseCount }}>
      {children}
    </CounterContext.Provider>
  )
}

export default MyContext
