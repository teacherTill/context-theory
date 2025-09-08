import React from 'react'
import CounterHeader from '../CounterHeader/CounterHeader'
import CounterDecrement from '../CounterDecrement/CounterDecrement'
import CounterIncrement from '../CounterIncrement/CounterIncrement'

const Counter = () => {
  return (
    <div>
      <CounterHeader />
      <CounterDecrement />
      <CounterIncrement />
    </div>
  )
}

export default Counter
