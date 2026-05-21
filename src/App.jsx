import { use, useState } from 'react'
import './App.css'



import React from 'react'

function App() {
  const [count, setCount] = useState(0)
  function inc() {
    setCount(count + 1)
  }

  function dec() {
    setCount(count - 1)

  }
  return (
    <div>
      <button onClick={inc}>Increment</button>
      <button onClick={dec}>Decrement</button>
      {count}

    </div>
  )
}



export default App
