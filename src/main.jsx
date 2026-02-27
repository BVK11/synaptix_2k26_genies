import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/careerverse.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
