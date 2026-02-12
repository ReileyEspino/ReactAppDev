import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className="container">
      <h1 className="title">TIME TO PRACTICE</h1>
      <p className="subtitle">
        One course, many goals! <span className="emoji">🎯</span>
      </p>

      <div className="card">
        <p className="card-label">LEARN REACT</p>
        <h2 className="card-title">In-depth</h2>
      </div>

      <div className="card">
        <p className="card-label">PRACTICE</p>
        <h2 className="card-title">
          Practice working with React components etc.
        </h2>
      </div>
    </div>

    </>
  )
}

export default App
