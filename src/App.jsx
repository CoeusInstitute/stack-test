import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="header">
        <h1>Stack Test</h1>
        <p className="subtitle">React + Vite + Vercel</p>
      </header>

      <main className="main">
        <div className="logos">
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="logo react" alt="React" />
          </a>
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="logo" alt="Vite" />
          </a>
        </div>

        <div className="card">
          <button onClick={() => setCount(c => c + 1)}>
            Count: {count}
          </button>
          <p className="hint">Click to verify React state works</p>
        </div>

        <div className="status-grid">
          <div className="status-item ok">
            <span className="dot" />
            <span>React 19</span>
          </div>
          <div className="status-item ok">
            <span className="dot" />
            <span>Vite Build</span>
          </div>
          <div className="status-item ok">
            <span className="dot" />
            <span>Vercel Deploy</span>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Stack test page &mdash; deployed successfully</p>
      </footer>
    </div>
  )
}

export default App
