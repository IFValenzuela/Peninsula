import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* false: necesario para que TransitionLink capture la página nueva y no la anterior */}
    <BrowserRouter unstable_useTransitions={false}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
