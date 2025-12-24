import React, { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount((curr) => {
      const next = curr + 5
      return next > 15 ? 15 : next
    })
  }

  const incrementOne = () => {
    setCount((curr) => (curr + 1 > 15 ? 15 : curr + 1))
  }

  const decrement = () => {
    setCount((curr) => {
      const next = curr - 5
      return next < 0 ? 0 : next
    })
  }

  return (
    <div className="app">
      <div className="card">
        <p>Счётчик: {count}</p>
        <div className="controls">
          <button aria-label="add five" onClick={increment}>+5</button>
          <button aria-label="add one" onClick={incrementOne}>+1</button>
          <button aria-label="subtract five" onClick={decrement}>-5</button>
        </div>
      </div>
    </div>
  )
}

export default App
