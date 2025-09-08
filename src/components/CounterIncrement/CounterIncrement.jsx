import { CounterContext } from '../../context/MyContext'
import { useContext } from 'react'

const CounterIncrement = () => {
  const { increaseCount } = useContext(CounterContext)
  return <button onClick={increaseCount}>CounterIncrement</button>
}

export default CounterIncrement
