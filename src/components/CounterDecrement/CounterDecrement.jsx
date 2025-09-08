import { CounterContext } from '../../context/MyContext'
import { useContext } from 'react'

const CounterDecrement = () => {
  const { decreaseCount } = useContext(CounterContext)
  return <button onClick={decreaseCount}>CounterDecrement</button>
}

export default CounterDecrement
