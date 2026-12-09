import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import FakeNewsMedias from './pages/FakeNewsMedias'
import { DialogProvider } from './components/Dialog'
import './index.css'

// Page publique, hors connexion et hors menu : accessible uniquement via son adresse /fakenewsMedias
const route = window.location.pathname.replace(/\/+$/, '').toLowerCase()
const publique = route === '/fakenewsmedias'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {publique ? (
      <FakeNewsMedias />
    ) : (
      <DialogProvider>
        <App />
      </DialogProvider>
    )}
  </React.StrictMode>
)
