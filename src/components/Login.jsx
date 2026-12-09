import { useState } from 'react'
import {
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
} from 'firebase/auth'
import { auth } from '../lib/firebase'

const MESSAGES = {
  'auth/invalid-credential':     'E-mail ou mot de passe incorrect.',
  'auth/wrong-password':         'E-mail ou mot de passe incorrect.',
  'auth/user-not-found':         'Aucun compte avec cet e-mail. Utilise « Créer mon compte ».',
  'auth/invalid-email':          "Cette adresse e-mail n'est pas valide.",
  'auth/email-already-in-use':   'Un compte existe déjà avec cet e-mail : connecte-toi.',
  'auth/weak-password':          'Mot de passe trop court (6 caractères minimum).',
  'auth/too-many-requests':      'Trop de tentatives. Réessaie dans quelques minutes.',
  'auth/network-request-failed': 'Pas de connexion internet.',
  'auth/operation-not-allowed':  "La connexion par e-mail n'est pas activée dans Firebase (Authentication → Sign-in method → E-mail/Mot de passe).",
}

export default function Login() {
  const [mode, setMode]   = useState('login') // login | signup
  const [email, setEmail] = useState('')
  const [pwd, setPwd]     = useState('')
  const [pwd2, setPwd2]   = useState('')
  const [busy, setBusy]   = useState(false)
  const [msg, setMsg]     = useState(null)    // { ok, texte }

  const erreur = (e) => setMsg({ ok: false, texte: MESSAGES[e.code] || 'Erreur : ' + (e.code || e.message) })

  const submit = async (e) => {
    e.preventDefault()
    setMsg(null)
    if (mode === 'signup' && pwd !== pwd2) return setMsg({ ok: false, texte: 'Les deux mots de passe sont différents.' })
    setBusy(true)
    try {
      if (mode === 'login') await signInWithEmailAndPassword(auth, email.trim(), pwd)
      else await createUserWithEmailAndPassword(auth, email.trim(), pwd)
    } catch (err) { erreur(err) }
    setBusy(false)
  }

  const oublie = async () => {
    setMsg(null)
    if (!email.trim()) return setMsg({ ok: false, texte: "Entre d'abord ton e-mail ci-dessus." })
    try {
      await sendPasswordResetEmail(auth, email.trim())
      setMsg({ ok: true, texte: 'E-mail envoyé : clique sur le lien reçu pour choisir un nouveau mot de passe.' })
    } catch (err) { erreur(err) }
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="brand-orb" style={{ margin: '0 auto 14px', width: 62, height: 62, fontSize: 30, borderRadius: 22 }}>🛍</div>
        <div className="login-title">Ma Boutique</div>
        <div className="login-sub">Lomé · Togo 🇹🇬</div>

        <div className="field" style={{ marginBottom: 12 }}>
          <label>E-mail</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            autoComplete="username" placeholder="ton@email.com" required />
        </div>
        <div className="field" style={{ marginBottom: 12 }}>
          <label>Mot de passe</label>
          <input type="password" value={pwd} onChange={e => setPwd(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength={6} />
        </div>
        {mode === 'signup' && (
          <div className="field" style={{ marginBottom: 12 }}>
            <label>Confirmer le mot de passe</label>
            <input type="password" value={pwd2} onChange={e => setPwd2(e.target.value)}
              autoComplete="new-password" required minLength={6} />
          </div>
        )}

        {msg && (
          <div style={{
            margin: '4px 0 12px', padding: '10px 14px', borderRadius: 12, fontSize: 12, fontWeight: 600,
            background: msg.ok ? 'var(--em-g)' : 'var(--coral-g)', color: msg.ok ? 'var(--em-d)' : 'var(--coral)',
          }}>{msg.texte}</div>
        )}

        <button className="btn btn-em" type="submit" disabled={busy} style={{ width: '100%', marginBottom: 12 }}>
          {busy ? '…' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
        </button>

        <div className="login-links">
          {mode === 'login' ? (
            <>
              <button type="button" onClick={oublie}>Mot de passe oublié ?</button>
              <button type="button" onClick={() => { setMode('signup'); setMsg(null) }}>Créer mon compte</button>
            </>
          ) : (
            <button type="button" onClick={() => { setMode('login'); setMsg(null) }}>← J'ai déjà un compte</button>
          )}
        </div>
      </form>
    </div>
  )
}
