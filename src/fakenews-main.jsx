// Point d'entrée de la page publique /fakenewsMedias (fakenews.html) : aucune dépendance à la boutique.
import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/nunito'
import '@fontsource-variable/lexend'
import './fakenews-base.css'
import FakeNewsMedias from './pages/FakeNewsMedias'

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><FakeNewsMedias /></React.StrictMode>)
