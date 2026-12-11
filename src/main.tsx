import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "./assets/styles/colors.css";
import { BrowserRouter } from 'react-router-dom'
import './assets/styles/typography.css'
import "./assets/styles/spacing.css"

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>

)
