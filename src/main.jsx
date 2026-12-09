import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// Page publique, hors connexion et hors menu : accessible uniquement via son adresse /fakenewsMedias.
// En production elle a son propre point d'entrée (fakenews.html) ; ce branchement sert au serveur de développement.
// Chaque partie est chargée à la demande : la page publique n'embarque pas la boutique (Firebase, etc.) et inversement.
const route = window.location.pathname.replace(/\/+$/, '').toLowerCase()
const publique = route === '/fakenewsmedias'
const racine = ReactDOM.createRoot(document.getElementById('root'))

if (publique) {
  import('./pages/FakeNewsMedias').then(({ default: FakeNewsMedias }) => {
    racine.render(<React.StrictMode><FakeNewsMedias /></React.StrictMode>)
  })
} else {
  Promise.all([import('./App'), import('./components/Dialog')]).then(([{ default: App }, { DialogProvider }]) => {
    racine.render(<React.StrictMode><DialogProvider><App /></DialogProvider></React.StrictMode>)
  })
}
