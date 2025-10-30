import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UserProvider } from './context/UserContext.jsx'; // 👈 1. UserProvider import kiya

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider> {/* 👈 2. App ko UserProvider se wrap kiya */}
      <App />
    </UserProvider>
  </StrictMode>,
)