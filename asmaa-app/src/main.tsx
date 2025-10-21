import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { DarkModeProvider } from './Context/DarkModeContext'

createRoot(document.getElementById('root')!).render(
    <DarkModeProvider>
    <BrowserRouter>
      <StrictMode>
        <App />
      </StrictMode>
    </BrowserRouter>
    </DarkModeProvider>


)
