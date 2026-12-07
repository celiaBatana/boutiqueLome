import { useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db, COLLECTIONS } from '../lib/firebase'
import { AERO } from '../hooks/useAeroport'
import { SCard } from '../components/UI'
import { today } from '../lib/utils'

// Toutes les collections de la boutique (Lomé + aéroport)
const SOURCES = [
  { col: COLLECTIONS.PRODUITS,        sheet: 'Produits' },
  { col: COLLECTIONS.VENTES,          sheet: 'Ventes' },
  { col: COLLECTIONS.DEPENSES,        sheet: 'Dépenses' },
  { col: COLLECTIONS.CAISSE,          sheet: 'Caisse & objectifs' },
  { col: COLLECTIONS.MARGES,          sheet: 'Marges' },
  { col: COLLECTIONS.NOTES,           sheet: 'Notes' },
  { col: COLLECTIONS.REAPPROS,        sheet: 'Réappros' },
  { col: COLLECTIONS.INVESTISSEMENTS, sheet: 'Investissements' },
  { col: AERO.PRODUITS,               sheet: 'Aéroport produits' },
  { col: AERO.VENTES,                 sheet: 'Aéroport ventes' },
  { col: AERO.DEPENSES,               sheet: 'Aéroport dépenses' },
]

export const LAST_BACKUP_KEY = 'boutique_last_backup'
export const getLastBackup = () => { try { return localStorage.getItem(LAST_BACKUP_KEY) } catch { return null } }
const setLastBackup = () => { try { localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString()) } catch { /* ignoré */ } }

// Timestamp Firestore → texte lisible
const clean = (v) => (v && typeof v.toDate === 'function') ? v.toDate().toISOString() : v

async function lireTout() {
  const data = {}, erreurs = []
  for (const { col, sheet } of SOURCES) {
    try {
      const snap = await getDocs(collection(db, col))
      data[col] = {
        sheet,
        rows: snap.docs.map(d => {
          const o = { id: d.id }
          Object.entries(d.data()).forEach(([k, v]) => { o[k] = clean(v) })
          return o
        }),
      }
    } catch (e) {
      erreurs.push(`${sheet} (${e.code || e.message})`)
      data[col] = { sheet, rows: [] }
    }
  }
  return { data, erreurs }
}

function telecharger(blob, nom) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = nom
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export default function Sauvegarde() {
  const [busy, setBusy]   = useState('')
  const [info, setInfo]   = useState(null)
  const [last, setLast]   = useState(getLastBackup())

  const run = async (type) => {
    setBusy(type); setInfo(null)
    try {
      const { data, erreurs } = await lireTout()
      const total = Object.values(data).reduce((a, x) => a + x.rows.length, 0)
      const nom = `boutique-sauvegarde-${today()}`

      if (type === 'json') {
        const out = { exportedAt: new Date().toISOString(), collections: {} }
        Object.entries(data).forEach(([col, x]) => { out.collections[col] = x.rows })
        telecharger(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }), nom + '.json')
      } else {
        const XLSX = await import('xlsx')
        const wb = XLSX.utils.book_new()
        Object.values(data).forEach(({ sheet, rows }) => {
          if (rows.length === 0) return
          const cles = [...new Set(rows.flatMap(r => Object.keys(r)))]
          const ordre = ['date', 'heure', ...cles.filter(k => !['date', 'heure', 'id'].includes(k)), 'id']
            .filter(k => cles.includes(k))
          const tri = [...rows].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
          const ws = XLSX.utils.json_to_sheet(tri, { header: ordre })
          XLSX.utils.book_append_sheet(wb, ws, sheet.slice(0, 31))
        })
        if (wb.SheetNames.length === 0) throw new Error('Aucune donnée trouvée')
        XLSX.writeFile(wb, nom + '.xlsx')
      }

      setLastBackup(); setLast(new Date().toISOString())
      setInfo({ ok: true, texte: `${total} enregistrements exportés.`, erreurs })
    } catch (e) {
      setInfo({ ok: false, texte: 'Erreur : ' + e.message, erreurs: [] })
    }
    setBusy('')
  }

  const lastTxt = last
    ? new Date(last).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + ' à ' + new Date(last).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    : 'jamais (sur cet appareil)'

  return (
    <div>
      <div className="topbar">
        <div className="page-title">Sauvegarde 💾</div>
      </div>

      <SCard title="Exporter toutes mes données">
        <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 16 }}>
          Télécharge une copie complète : produits, ventes, dépenses, caisse et objectifs, marges, notes,
          réappros, investissements, et la boutique aéroport. Garde le fichier sur ton téléphone, ton ordinateur
          ou dans un mail.
        </p>
        <div className="flex-row">
          <button className="btn btn-em" onClick={() => run('xlsx')} disabled={!!busy}>
            {busy === 'xlsx' ? '… export en cours' : '📗 Télécharger en Excel'}
          </button>
          <button className="btn btn-gold" onClick={() => run('json')} disabled={!!busy}>
            {busy === 'json' ? '… export en cours' : '🗂 Télécharger en JSON'}
          </button>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)' }}>
          Dernière sauvegarde sur cet appareil : <strong style={{ color: 'var(--em-d)' }}>{lastTxt}</strong>
        </div>

        {info && (
          <div style={{
            marginTop: 14, padding: '12px 16px', borderRadius: 14, fontSize: 13, fontWeight: 600,
            background: info.ok ? 'var(--em-g)' : 'var(--coral-g)',
            color: info.ok ? 'var(--em-d)' : 'var(--coral)',
          }}>
            {info.ok ? '✅ ' : '⚠️ '}{info.texte}
            {info.erreurs.length > 0 && (
              <div style={{ marginTop: 6, fontWeight: 500, fontSize: 12 }}>
                Non lus : {info.erreurs.join(', ')} — vérifie les règles Firestore de ces collections.
              </div>
            )}
          </div>
        )}
      </SCard>

      <SCard title="Quel format choisir ?">
        <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>
          <strong>Excel</strong> : une feuille par type de données, pour regarder ou calculer tranquillement.<br />
          <strong>JSON</strong> : la copie technique complète, avec tous les champs. C'est elle qui permettrait
          de reconstruire la base si elle était un jour vidée. Un export de chaque, une fois par mois, est une bonne habitude.
        </div>
      </SCard>
    </div>
  )
}
