import { useContext } from 'react'
import { CounterContext } from '../../context/MyContext'

const CounterHeader = () => {
  const { count } = useContext(CounterContext)
  return <h1>{count}</h1>
}

export default CounterHeader
