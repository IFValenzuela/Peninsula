import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Lets the styles tell a click from the keyboard, so focus rings only follow the keyboard
const root = document.documentElement
addEventListener('pointerdown', () => { root.dataset.pointer = '' }, true)
addEventListener('keydown', () => { delete root.dataset.pointer }, true)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
