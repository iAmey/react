import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './Hello'
import Hello from './Hello'
import Welcome from './Welcome'
import Info from './Info'
import Counter from './Counter'
import MessageBox from './MessagBox'
import DisplayMessage from './MessagBox'
import Profile from './Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    /*
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
    */
    <>
      <div>
        <Hello />
      </div>
      <div>
        <Welcome />
      </div>
      <div>
        <Info />
      </div>
      <div>
        <Counter />
      </div>
      <div>
        <MessageBox />
      </div>
      <div>
        <Profile name="Amey" designation="IT Manager"/>
      </div>
      <div>
        <Profile name="Alex" designation="Developer"/>
      </div>
      
    </>
  )
}

export default App
