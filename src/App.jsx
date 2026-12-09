import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './lib/firebase'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Ventes from './pages/Ventes'
import Stocks from './pages/Stocks'
import Depenses from './pages/Depenses'
import Historique from './pages/Historique'
import Investissements from './pages/Investissements'
import Marges from './pages/Marges'
import Classement from './pages/Classement'
import Aeroport from './pages/Aeroport'
import Sauvegarde from './pages/Sauvegarde'

const PAGES = {
  dashboard:  Dashboard,
  ventes:     Ventes,
  stocks:     Stocks,
  depenses:   Depenses,
  historique: Historique,
  investissements: Investissements,
  marges: Marges,
  classement: Classement,
  aeroport: Aeroport,
  sauvegarde: Sauvegarde,
}

function Shell({ user }) {
  const [page, setPage]       = useState('dashboard')
  const [denied, setDenied]   = useState(false)

  useEffect(() => {
    const on = () => setDenied(true)
    window.addEventListener('firebase-denied', on)
    return () => window.removeEventListener('firebase-denied', on)
  }, [])
  const [sideOpen, setSideOpen] = useState(false)

  const PageComponent = PAGES[page] || Dashboard

  return (
    <div className="shell">
      <button className="ham" onClick={() => setSideOpen(o => !o)}>☰</button>

      <Sidebar
        page={page}
        setPage={setPage}
        open={sideOpen}
        onClose={() => setSideOpen(false)}
        user={user}
      />

      <main className="main">
        {denied && (
          <div className="alert-strip">
            <span style={{ fontSize: 20 }}>🔒</span>
            <div style={{ flex: 1, fontSize: 13, color: 'var(--coral)', fontWeight: 600 }}>
              Accès refusé aux données pour {user.email}. Ce compte n'est pas autorisé dans les règles Firestore.
            </div>
          </div>
        )}
        <PageComponent setPage={setPage} />
      </main>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(undefined) // undefined = vérification en cours, null = déconnecté

  useEffect(() => onAuthStateChanged(auth, u => setUser(u)), [])

  if (user === undefined) return <div className="login-wrap"><div className="spinner" /></div>
  if (!user) return <Login />
  return <Shell user={user} />
}
