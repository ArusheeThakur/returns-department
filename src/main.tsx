import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import printerMaster from './assets/printer-master.jpeg'
import './styles.css'

function App() {
  return (
    <main className="placeholder">
      <header className="placeholder-header">
        <h1>Returns Department <span>— 2026</span></h1>
        <p>Terminal offline</p>
      </header>
      <img
        className="printer"
        src={printerMaster}
        width={2720}
        height={1530}
        alt="Ivory returns terminal with a green LCD, a burgundy PROCESS key, and a receipt slot"
      />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
