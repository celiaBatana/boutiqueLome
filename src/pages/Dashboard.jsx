import { useState, useMemo } from 'react'
import { useProduits, useVentes, useDepenses, useCaisse, useMarges } from '../hooks/useFirebase'
import { StatCard, SCard, Spinner, Empty, ProgBar, BarChart } from '../components/UI'
import { fmt, today, currentMonth, monthKey, fmtMonth } from '../lib/utils'

const PAGE_SIZE = 15

// ── Heatmap ──
function Heatmap({ days, top4, maxDay }) {
  const getColor = (total) => {
  if (total === 0) return { bg: 'var(--bg)', text: 'var(--text3)', border: 'var(--border2)' }
  if (total < 1000) return { bg: 'rgba(232,69,69,.1)', text: 'var(--coral)', border: 'rgba(232,69,69,.2)' }
  if (total < 2000) return { bg: 'rgba(240,165,0,.13)', text: '#8a5c00', border: 'rgba(240,165,0,.25)' }
  // Vert uniforme — même teinte, juste l'opacité qui monte
  const intensity = Math.min(0.9, 0.18 + ((total - 2000) / Math.max(maxDay - 2000, 1)) * 0.72)
  return {
    bg: `rgba(14,165,107,${intensity.toFixed(2)})`,
    text: intensity > 0.45 ? '#fff' : 'var(--em-d)',
    border: `rgba(14,165,107,${Math.min(1, intensity + 0.15).toFixed(2)})`
  }
}

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {days.map(({ day, total, rest, pending }) => {
          const isTop = top4.includes(day)
          if (rest || pending) {
            return (
              <div key={day} title={rest ? 'Mercredi — jour de repos' : "Aujourd'hui — en cours"} style={{
                width: 52, borderRadius: 10, padding: '8px 4px', textAlign: 'center',
                background: rest ? '#e9ece9' : 'var(--bg)',
                border: rest ? '1.5px dashed #c9cfc9' : '1.5px dashed var(--border)',
              }}>
                <div style={{ fontSize: 10, color: '#9aa39b', fontWeight: 600, marginBottom: 4 }}>{day}</div>
                <div style={{ fontSize: 9, fontWeight: 700, color: '#9aa39b' }}>{rest ? 'Repos' : 'en cours'}</div>
              </div>
            )
          }
          const { bg, text, border } = total === 0
            ? { bg: 'rgba(232,69,69,.14)', text: 'var(--coral)', border: 'rgba(232,69,69,.32)' }
            : getColor(total)
          return (
            <div key={day} title={total > 0 ? fmt(total) + ' FCFA' : 'Aucune vente (jour travaillé)'} style={{
              width: 52, borderRadius: 10, background: bg,
              border: isTop ? '2px solid var(--em)' : `1.5px solid ${border}`,
              padding: '8px 4px', textAlign: 'center', transition: 'all .2s',
              boxShadow: isTop ? '0 4px 12px rgba(14,165,107,.25)' : 'none', cursor: 'default',
            }}>
              <div style={{ fontSize: 10, color: total === 0 ? 'var(--text3)' : text, fontWeight: 600, marginBottom: 4, opacity: .8 }}>{day}</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: text, fontFamily: 'Nunito,sans-serif', lineHeight: 1.2 }}>
                {total > 0 ? fmt(total) : '0'}
              </div>
              {isTop && total > 0 && <div style={{ fontSize: 9, marginTop: 3 }}>🏆</div>}
            </div>
          )
        })}
      </div>
      {/* Comptage */}
      {(() => {
        const actifs = days.filter(d => !d.rest && !d.pending) // jours où elle est censée travailler
        const rouges = actifs.filter(d => d.total < 1000).length  // inclut les jours à 0
        const oranges = actifs.filter(d => d.total >= 1000 && d.total < 2000).length
        const repos = days.filter(d => d.rest).length
        const verts = actifs.filter(d => d.total >= 2000).length
        return (
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(232,69,69,.08)', border: '1px solid rgba(232,69,69,.2)', borderRadius: 8, padding: '4px 10px' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(232,69,69,.4)', display: 'inline-block' }} />
                <span style={{ fontSize: 11, color: 'var(--coral)', fontWeight: 700 }}>{rouges} jour{rouges > 1 ? 's' : ''}</span>
                <span style={{ fontSize: 10, color: 'var(--text3)' }}>&lt; 1 000 FCFA (dont 0)</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(240,165,0,.08)', border: '1px solid rgba(240,165,0,.2)', borderRadius: 8, padding: '4px 10px' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(240,165,0,.5)', display: 'inline-block' }} />
                <span style={{ fontSize: 11, color: '#8a5c00', fontWeight: 700 }}>{oranges} jour{oranges > 1 ? 's' : ''}</span>
                <span style={{ fontSize: 10, color: 'var(--text3)' }}>1 000 – 2 000 FCFA</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(14,165,107,.08)', border: '1px solid rgba(14,165,107,.2)', borderRadius: 8, padding: '4px 10px' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(14,165,107,.6)', display: 'inline-block' }} />
                <span style={{ fontSize: 11, color: 'var(--em-d)', fontWeight: 700 }}>{verts} jour{verts > 1 ? 's' : ''}</span>
                <span style={{ fontSize: 10, color: 'var(--text3)' }}>&gt; 2 000 FCFA</span>
              </span>
            </div>
            <div style={{ fontSize: 10, color: 'var(--text3)' }}>
              🏆 Top 4 jours · {actifs.length} jour{actifs.length > 1 ? 's' : ''} d'ouverture · {repos} mercredi{repos > 1 ? 's' : ''} de repos (grisé{repos > 1 ? 's' : ''})
            </div>
          </div>
        )
      })()}
    </>
  )
}

// ── ReportBlock ──
function ReportBlock({ m, getReport, setReport, resetReport, isAuto, caisse }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal]         = useState('')
  const rep = getReport(m)

  return (
    <div style={{
      background: 'linear-gradient(135deg,#fff1b8 0%,#ffe08a 50%,#fff9e0 100%)',
      border: '1.5px solid rgba(240,165,0,.3)',
      borderRadius: 24, padding: '18px 22px', marginBottom: 20,
      display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
      boxShadow: '0 14px 34px rgba(240,165,0,.22), inset 0 1px 0 rgba(255,255,255,.7)',
    }}>
      <div style={{ fontSize: 24 }}>💼</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#8a5c00', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }}>
          Report du mois précédent
        </div>
        {editing ? (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="number" value={val}
              onChange={e => setVal(e.target.value)}
              placeholder="Montant en FCFA" autoFocus
              style={{ width: 150, padding: '6px 10px', borderRadius: 8, border: '1.5px solid #f0a500', fontFamily: 'Lexend,sans-serif', fontSize: 13 }}
            />
            <button className="btn btn-gold btn-sm"
              onClick={async () => { await setReport(m, val); setEditing(false) }}>
              ✔ Enregistrer
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => setEditing(false)}>Annuler</button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 20, color: rep > 0 ? '#8a5c00' : 'var(--text3)' }}>
              {fmt(rep)} FCFA
            </span>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#8a5c00', background: 'rgba(255,255,255,.6)', border: '1px solid rgba(240,165,0,.3)', borderRadius: 99, padding: '2px 9px' }}>
              {isAuto(m) ? '⚙️ auto · caisse du mois précédent' : '✍️ saisi à la main'}
            </span>
            <button
              onClick={() => { setVal(rep); setEditing(true) }}
              style={{ background: 'rgba(240,165,0,.15)', color: '#8a5c00', border: '1px solid rgba(240,165,0,.3)', borderRadius: 7, padding: '4px 12px', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}
            >
              ✏️ Modifier
            </button>
            {!isAuto(m) && (
              <button
                onClick={() => resetReport(m)}
                title="Revenir à la caisse du mois précédent"
                style={{ background: 'rgba(255,255,255,.6)', color: '#8a5c00', border: '1px solid rgba(240,165,0,.3)', borderRadius: 7, padding: '4px 12px', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}
              >
                ↺ Auto
              </button>
            )}
          </div>
        )}
      </div>
      {true && (
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, color: '#8a5c00', fontWeight: 600, textTransform: 'uppercase', marginBottom: 2 }}>Caisse totale</div>
          <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 20, color: caisse >= 0 ? 'var(--em-d)' : 'var(--coral)' }}>
            {fmt(caisse)} FCFA
          </div>
          <div style={{ fontSize: 10, color: 'var(--text3)' }}>report + revenus - dépenses</div>
        </div>
      )}
    </div>
  )
}

// ── Objectif du mois ──
function ObjectifBlock({ m, total, getObjectif, setObjectif, isObjectifAuto }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal]         = useState('')
  const objectif = getObjectif(m)
  const pct      = objectif > 0 ? Math.round(total / objectif * 100) : 0
  const atteint  = objectif > 0 && total >= objectif

  // Jours d'ouverture restants (mercredi = repos), aujourd'hui inclus
  let joursRestants = 0
  if (m === currentMonth()) {
    const [y, mo] = m.split('-').map(Number)
    const fin = new Date(y, mo, 0).getDate()
    for (let d = new Date().getDate(); d <= fin; d++) {
      if (new Date(y, mo - 1, d).getDay() !== 3) joursRestants++
    }
  }
  const reste = Math.max(0, objectif - total)
  const parJour = joursRestants > 0 ? Math.ceil(reste / joursRestants) : 0
  const couleur = atteint ? 'linear-gradient(90deg,#f0a500,#ffd44a)' : 'linear-gradient(90deg,var(--em),var(--em2))'

  return (
    <div style={{
      background: 'rgba(255,255,255,.82)', border: '1.5px solid var(--border)', borderRadius: 24,
      padding: '18px 22px', marginBottom: 20, boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
        <span style={{ fontSize: 22 }}>{atteint ? '🏆' : '🎯'}</span>
        <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: 14, color: 'var(--em-dd)', flex: 1 }}>
          Objectif de ventes — {fmtMonth(m)}
        </div>
        {editing ? (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <input type="number" value={val} autoFocus placeholder="Objectif en FCFA"
              onChange={e => setVal(e.target.value)} style={{ width: 160, padding: '7px 12px' }} />
            <button className="btn btn-em btn-sm" onClick={async () => { await setObjectif(m, val); setEditing(false) }}>✔ Enregistrer</button>
            {objectif > 0 && !isObjectifAuto(m) && (
              <button className="btn btn-del btn-sm" onClick={async () => { await setObjectif(m, 0); setEditing(false) }}>Retirer</button>
            )}
            <button className="btn btn-outline btn-sm" onClick={() => setEditing(false)}>Annuler</button>
          </div>
        ) : (
          <button className="btn btn-outline btn-sm" onClick={() => { setVal(objectif || ''); setEditing(true) }}>
            ✏️ {objectif > 0 ? 'Modifier' : 'Définir un objectif'}
          </button>
        )}
      </div>

      {objectif > 0 ? (
        <>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 24, color: atteint ? '#8a5c00' : 'var(--em-d)' }}>{fmt(total)}</span>
            <span style={{ fontSize: 13, color: 'var(--text2)' }}>/ {fmt(objectif)} FCFA</span>
            <span className={`badge ${atteint ? 'b-gold' : 'b-green'}`}>{pct}%</span>
            {isObjectifAuto(m) && <span style={{ fontSize: 10, color: 'var(--text3)' }}>⚙️ repris du mois précédent</span>}
          </div>
          <div className="prog-track" style={{ height: 12 }}>
            <div className="prog-fill" style={{ width: Math.min(100, pct) + '%', background: couleur }} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8 }}>
            {atteint
              ? `🎉 Objectif atteint${total > objectif ? ` — ${fmt(total - objectif)} FCFA au-dessus` : ''} !`
              : m === currentMonth()
                ? `Il reste ${fmt(reste)} FCFA à vendre, soit environ ${fmt(parJour)} FCFA par jour sur ${joursRestants} jour${joursRestants > 1 ? 's' : ''} d'ouverture (hors mercredi).`
                : `Objectif non atteint : il manquait ${fmt(reste)} FCFA.`}
          </div>
        </>
      ) : (
        <div style={{ fontSize: 12, color: 'var(--text3)' }}>
          Fixe un montant de ventes à atteindre ce mois-ci : la barre de progression se met à jour à chaque vente.
        </div>
      )}
    </div>
  )
}

// ── Rappel de sauvegarde ──
function BackupReminder({ setPage }) {
  let last = null
  try { last = localStorage.getItem('boutique_last_backup') } catch { /* ignoré */ }
  const jours = last ? Math.floor((Date.now() - new Date(last).getTime()) / 86400000) : null
  if (jours !== null && jours < 30) return null
  return (
    <div className="alert-strip" style={{ background: 'linear-gradient(135deg,rgba(14,165,107,.1),rgba(255,212,74,.12))', borderColor: 'rgba(14,165,107,.3)' }}>
      <span style={{ fontSize: 20 }}>💾</span>
      <div style={{ flex: 1, fontSize: 13, color: 'var(--em-dd)', fontWeight: 600 }}>
        {jours === null ? "Tu n'as pas encore fait de sauvegarde sur cet appareil." : `Dernière sauvegarde il y a ${jours} jours.`}
      </div>
      <button className="btn btn-outline btn-sm" onClick={() => setPage('sauvegarde')}>Sauvegarder →</button>
    </div>
  )
}

// ── Comparaison mois/mois ──
function ComparaisonMois({ current, previous, labelCurrent, labelPrevious }) {
  if (!previous) return null

  const items = [
    { label: 'Revenus', cur: current.tvM, prev: previous.tvM, color: 'var(--em)' },
    { label: 'Dépenses', cur: current.tdM, prev: previous.tdM, color: 'var(--coral)', inverse: true },
    { label: 'Bénéfice estimé', cur: current.benEstime, prev: previous.benEstime, color: 'var(--violet)' },
  ]

  return (
    <div style={{
      background: 'linear-gradient(135deg,rgba(99,102,241,.06),rgba(99,102,241,.02))',
      border: '1.5px solid rgba(99,102,241,.2)',
      borderRadius: 24, padding: '18px 22px', marginBottom: 20,
      boxShadow: '0 14px 34px rgba(99,102,241,.16)',
    }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--violet)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 12 }}>
        📊 Comparaison {labelCurrent} vs {labelPrevious}
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {items.map(({ label, cur, prev, color, inverse }) => {
          const diff = cur - prev
          const pct = prev > 0 ? Math.round(diff / prev * 100) : cur > 0 ? 100 : 0
          const isUp = inverse ? diff < 0 : diff > 0
          const isNeutral = diff === 0
          return (
            <div key={label} style={{
              flex: 1, minWidth: 120,
              background: '#fff',
              borderRadius: 16, padding: '12px 16px',
              border: '1.5px solid rgba(99,102,241,.15)',
            }}>
              <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
              <div style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: 16, color, marginBottom: 4 }}>
                {fmt(cur)} FCFA
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 13 }}>{isNeutral ? '➡️' : isUp ? '📈' : '📉'}</span>
                <span style={{
                  fontSize: 11, fontWeight: 700,
                  color: isNeutral ? 'var(--text3)' : isUp ? 'var(--em)' : 'var(--coral)'
                }}>
                  {isNeutral ? '=' : (diff > 0 ? '+' : '')}{pct}%
                </span>
                <span style={{ fontSize: 10, color: 'var(--text3)' }}>vs {fmt(prev)} FCFA</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Tableau ventes paginé ──
function VentesMoisTable({ ventes, setPage: setAppPage }) {
  const [page, setPage] = useState(1)
  const sorted = useMemo(() =>
    ventes.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  , [ventes])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const slice = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const btnPage = (active) => ({
    padding: '4px 10px', borderRadius: 7, cursor: 'pointer',
    fontFamily: 'Lexend,sans-serif', fontSize: 12, fontWeight: 600,
    background: active ? 'var(--em)' : 'var(--bg)',
    color: active ? '#fff' : 'var(--text2)',
    border: active ? 'none' : '1.5px solid var(--border)',
    transition: 'all .15s',
  })

  return (
    <SCard
      title="🧾 Toutes les ventes du mois"
      action={<button className="btn btn-outline btn-sm" onClick={() => setAppPage('ventes')}>Gérer →</button>}
    >
      <div className="tw">
        <table>
          <thead><tr><th>Date</th><th>Produit</th><th>Total</th></tr></thead>
          <tbody>
            {slice.length === 0
              ? <tr><td colSpan={3}><Empty icon="🛒" text="Aucune vente ce mois" /></td></tr>
              : slice.map(v => (
                <tr key={v.id}>
                  <td style={{ color: 'var(--text3)', fontSize: 11, whiteSpace: 'nowrap' }}>
                    {v.date.slice(8,10)}/{v.date.slice(5,7)}
                  </td>
                  <td>
                    <strong>{v.prodNom}</strong>
                    {v.typeCredit && <span className="badge b-sky" style={{ marginLeft: 6, fontSize: 9 }}>📱</span>}
                  </td>
                  <td><span style={{ color: 'var(--em)', fontWeight: 700 }}>{fmt(v.total)} FCFA</span></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 11, color: 'var(--text3)' }}>
            {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} sur {sorted.length} ventes
          </span>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <button style={btnPage(false)} onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Préc.</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} style={btnPage(p === page)} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button style={btnPage(false)} onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Suiv. →</button>
          </div>
        </div>
      )}
    </SCard>
  )
}

// ── Helper : calcul stats d'un mois ──
function calcMoisStats(m, ventes, depenses, produits, marges, getReport) {
  const ms  = ventes.filter(v => (v.date || '').startsWith(m))
  const md  = depenses.filter(d => (d.date || '').startsWith(m))
  const tvM = ms.reduce((a, v) => a + (v.total || 0), 0)
  const tdM = md.reduce((a, d) => a + (d.montant || 0), 0)
  const report = getReport(m)
  const benEstime = Math.round(ms.reduce((a, v) => {
    const cat = v.typeCredit ? 'Crédit téléphonique'
      : (produits.find(p => p.id === v.prodId)?.cat || v.prodCat || 'Autre')
    return a + (v.total || 0) * ((marges?.[cat] ?? 20) / 100)
  }, 0))
  return { tvM, tdM, benEstime, report }
}

function prevMonth(m) {
  const [y, mo] = m.split('-').map(Number)
  const d = new Date(y, mo - 2, 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

// ── Dashboard principal ──
export default function Dashboard({ setPage }) {
  const { produits, loading: lP } = useProduits()
  const { ventes,   loading: lV } = useVentes()
  const { depenses, loading: lD } = useDepenses()
  const { getReport, setReport, resetReport, isAuto, setObjectif, getObjectif, isObjectifAuto } = useCaisse(ventes, depenses)
  const { marges }                = useMarges()

  const t = today()
  const [onglet, setOnglet]   = useState('today')
  const [moisSel, setMoisSel] = useState(currentMonth())

  const moisDispos = useMemo(() => {
    const s = new Set([...ventes.map(v => monthKey(v.date)), currentMonth()])
    return [...s].filter(Boolean).sort().reverse()
  }, [ventes])

  const stats = useMemo(() => {
    const m = onglet === 'today' ? currentMonth() : moisSel
    const ts  = ventes.filter(v => v.date === t)
    const ms  = ventes.filter(v => (v.date || '').startsWith(m))
    const md  = depenses.filter(d => (d.date || '').startsWith(m))
    const tvT = ts.reduce((a, v) => a + (v.total || 0), 0)
    const tvM = ms.reduce((a, v) => a + (v.total || 0), 0)
    const tdM = md.reduce((a, d) => a + (d.montant || 0), 0)
    const low = produits.filter(p => p.stock <= p.seuil)
    const report = getReport(m)
    const caisse = tvM - tdM + report

    const topMap = {}
    ms.filter(v => !v.typeCredit).forEach(v => {
      topMap[v.prodNom] = (topMap[v.prodNom] || 0) + (v.qty || 0)
    })
    const top = Object.entries(topMap).sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([label, value]) => ({ label, value }))

    const dayMap = {}
    ms.forEach(v => {
      const day = (v.date || '').slice(8, 10)
      if (day) dayMap[day] = (dayMap[day] || 0) + (v.total || 0)
    })
    const [yy, mm] = m.split('-').map(Number)
    const nbJours = new Date(yy, mm, 0).getDate()
    const days = Array.from({ length: nbJours }, (_, i) => {
      const d = String(i + 1).padStart(2, '0')
      const date = `${m}-${d}`
      const total = dayMap[d] || 0
      const mercredi = new Date(yy, mm - 1, i + 1).getDay() === 3
      return {
        day: d, total,
        rest: mercredi && total === 0,          // mercredi = jour de repos
        pending: date === today() && total === 0, // aujourd'hui, pas encore de vente
      }
    }).filter(d => (m + '-' + d.day) <= today())
    const maxDay = Math.max(...days.map(d => d.total), 1)
    const top4 = [...days].filter(d => d.total > 0).sort((a, b) => b.total - a.total).slice(0, 4).map(d => d.day)

    const catStatsMap = {}
    ms.forEach(v => {
      const cat = v.typeCredit ? 'Crédit téléphonique'
        : (produits.find(p => p.id === v.prodId)?.cat || v.prodCat || 'Autre')
      if (!catStatsMap[cat]) catStatsMap[cat] = { total: 0, count: 0 }
      catStatsMap[cat].total += v.total || 0
      catStatsMap[cat].count += 1
    })
    const catStats = Object.entries(catStatsMap)
      .map(([cat, d]) => ({ cat, ...d }))
      .sort((a, b) => b.total - a.total)

    const benEstime = Math.round(
      ms.reduce((a, v) => {
        const cat = v.typeCredit ? 'Crédit téléphonique'
          : (produits.find(p => p.id === v.prodId)?.cat || v.prodCat || 'Autre')
        const pct = (marges?.[cat] ?? 20) / 100
        return a + (v.total || 0) * pct
      }, 0)
    )

    // Mois précédent
    const mPrev = prevMonth(m)
    const prevStats = calcMoisStats(mPrev, ventes, depenses, produits, marges, getReport)

    return { ts, ms, tvT, tvM, tdM, ben: tvM - tdM, caisse, report, low, top, days, top4, maxDay, m, catStats, benEstime, prevStats, mPrev }
  }, [ventes, depenses, produits, t, onglet, moisSel, getReport, marges])

  if (lP || lV || lD) return <Spinner />

  const tabBtn = (active) => ({
    padding: '9px 20px', borderRadius: 99, cursor: 'pointer',
    fontFamily: 'Lexend,sans-serif', fontSize: 13, fontWeight: 600,
    transition: 'all .18s',
    background: active ? 'linear-gradient(135deg,var(--em),var(--em2))' : 'rgba(255,255,255,.75)',
    color: active ? '#fff' : 'var(--text2)',
    boxShadow: active ? '0 8px 20px rgba(14,165,107,.32)' : 'none',
    border: active ? 'none' : '1.5px solid var(--border)',
  })

  const StocksFaibles = () => (
    <SCard title="⚠️ Stocks faibles">
      {stats.low.length === 0
        ? <Empty icon="✅" text="Tous les stocks sont OK !" />
        : stats.low.slice(0, 6).map(p => {
          const col = p.stock === 0 ? 'var(--coral)' : 'var(--gold)'
          return (
            <div key={p.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{p.nom}</span>
                <span className={p.stock === 0 ? 'badge b-red' : 'badge b-gold'}>
                  {p.cat === 'Crédit téléphonique'
                    ? fmt(p.stock) + ' FCFA'
                    : p.stock + ' restant' + (p.stock > 1 ? 's' : '')}
                </span>
              </div>
              <ProgBar value={p.stock} max={Math.max(p.seuil * 3, 1)} color={col} />
            </div>
          )
        })
      }
    </SCard>
  )

  const CatStats = () => (
    <SCard title="🗂 Revenus par catégorie">
      {stats.catStats.length === 0
        ? <Empty icon="📊" text="Aucune vente ce mois" />
        : (() => {
          const max = Math.max(...stats.catStats.map(c => c.total), 1)
          return stats.catStats.map(({ cat, total, count }, i) => {
            const pct = Math.round(total / max * 100)
            const colors = ['var(--em)','var(--gold)','var(--sky)','var(--violet)','var(--coral)','#10b981','#f59e0b','#3b82f6']
            const col = colors[i % colors.length]
            return (
              <div key={cat} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{cat}</span>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: 14, color: col }}>
                      {fmt(total)} FCFA
                    </span>
                    <span style={{ fontSize: 10, color: 'var(--text3)', marginLeft: 6 }}>
                      {count} vente{count > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
                <div className="prog-track">
                  <div className="prog-fill" style={{ width: pct + '%', background: col }} />
                </div>
              </div>
            )
          })
        })()
      }
    </SCard>
  )

  return (
    <div>
      <div className="topbar">
        <div className="page-title">
          {onglet === 'today' ? 'Bonjour 👋' : `📅 ${fmtMonth(moisSel)}`}
        </div>
        <div className="date-pill">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      {/* Onglets */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <button style={tabBtn(onglet === 'today')} onClick={() => setOnglet('today')}>🌅 Aujourd'hui</button>
        <button style={tabBtn(onglet === 'mois')} onClick={() => setOnglet('mois')}>📅 Par mois</button>
        {onglet === 'mois' && (
          <select value={moisSel} onChange={e => setMoisSel(e.target.value)}
            style={{ padding: '8px 30px 8px 12px', borderRadius: 10, border: '1.5px solid var(--border)', background: 'var(--bg)', fontFamily: 'Lexend,sans-serif', fontSize: 13, color: 'var(--text)' }}>
            {moisDispos.map(m => <option key={m} value={m}>{fmtMonth(m)}</option>)}
          </select>
        )}
      </div>

      <BackupReminder setPage={setPage} />

      {/* Alertes stocks */}
      {stats.low.length > 0 && (
        <div className="alert-strip">
          <span style={{ fontSize: 20 }}>⚠️</span>
          <div style={{ flex: 1 }}>
            <strong style={{ color: 'var(--coral)', fontSize: 13 }}>
              {stats.low.length} produit{stats.low.length > 1 ? 's' : ''} presque épuisé{stats.low.length > 1 ? 's' : ''} !
            </strong>
            <div className="alert-pills">
              {stats.low.map(p => (
                <span key={p.id} className="alert-pill">
                  {p.nom} — {p.cat === 'Crédit téléphonique' ? fmt(p.stock) + ' FCFA' : p.stock + ' restant' + (p.stock > 1 ? 's' : '')}
                </span>
              ))}
            </div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => setPage('stocks')}>Voir stocks →</button>
        </div>
      )}

      {/* ══ ONGLET AUJOURD'HUI ══ */}
      {onglet === 'today' && (
        <>
          <ObjectifBlock m={currentMonth()} total={stats.tvM} getObjectif={getObjectif} setObjectif={setObjectif} isObjectifAuto={isObjectifAuto} />

          <ReportBlock m={currentMonth()} getReport={getReport} setReport={setReport} resetReport={resetReport} isAuto={isAuto} caisse={stats.caisse} />

          <ComparaisonMois
            current={{ tvM: stats.tvM, tdM: stats.tdM, benEstime: stats.benEstime }}
            previous={stats.prevStats}
            labelCurrent={fmtMonth(stats.m)}
            labelPrevious={fmtMonth(stats.mPrev)}
          />

          <div className="stat-grid">
            <StatCard colorClass="c0" icon="💰" label="Ventes aujourd'hui"
              value={fmt(stats.tvT)} sub={`FCFA · ${stats.ts.length} vente${stats.ts.length > 1 ? 's' : ''}`} />
            <StatCard colorClass="c1" icon="📈" label="Revenus du mois"
              value={fmt(stats.tvM)} sub="FCFA" />
            <StatCard colorClass="c2" icon="📉" label="Dépenses du mois"
              value={fmt(stats.tdM)} sub="FCFA" />
            <StatCard colorClass="c3" icon="💼" label="Caisse"
              value={fmt(stats.caisse)}
              sub={stats.report > 0 ? `dont report ${fmt(stats.report)} FCFA` : 'FCFA ce mois'} />
            <StatCard colorClass="c4" icon="💹" label="Bénéfice estimé"
              value={fmt(stats.benEstime)}
              sub={`FCFA · ${stats.tvM > 0 ? Math.round(stats.benEstime / stats.tvM * 100) : 0}% de marge`} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="two-col">
            <SCard title="🧾 Ventes d'aujourd'hui"
              action={<button className="btn btn-outline btn-sm" onClick={() => setPage('ventes')}>Tout voir →</button>}>
              <div className="tw">
                <table>
                  <thead><tr><th>Produit</th><th>Qté</th><th>Montant</th></tr></thead>
                  <tbody>
                    {stats.ts.length === 0
                      ? <tr><td colSpan={3}><Empty icon="🛒" text="Aucune vente aujourd'hui" /></td></tr>
                      : stats.ts.map(v => (
                        <tr key={v.id}>
                          <td><strong>{v.prodNom}</strong></td>
                          <td>{v.typeCredit ? `${fmt(v.qty)} FCFA` : v.qty}</td>
                          <td><span style={{ color: 'var(--em)', fontWeight: 700 }}>{fmt(v.total)} FCFA</span></td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </SCard>

            <SCard title="🏆 Top produits du mois">
              <BarChart data={stats.top} />
            </SCard>

            <StocksFaibles />

            <SCard title={`📆 Ventes par jour — ${fmtMonth(stats.m)}`}>
              <Heatmap days={stats.days} top4={stats.top4} maxDay={stats.maxDay} />
            </SCard>
          </div>
        </>
      )}

      {/* ══ ONGLET PAR MOIS ══ */}
      {onglet === 'mois' && (
        <>
          <ObjectifBlock m={moisSel} total={stats.tvM} getObjectif={getObjectif} setObjectif={setObjectif} isObjectifAuto={isObjectifAuto} />

          <ReportBlock m={moisSel} getReport={getReport} setReport={setReport} resetReport={resetReport} isAuto={isAuto} caisse={stats.caisse} />

          <ComparaisonMois
            current={{ tvM: stats.tvM, tdM: stats.tdM, benEstime: stats.benEstime }}
            previous={stats.prevStats}
            labelCurrent={fmtMonth(stats.m)}
            labelPrevious={fmtMonth(stats.mPrev)}
          />

          <div className="stat-grid">
            <StatCard colorClass="c0" icon="💰" label="Revenus"
              value={fmt(stats.tvM)} sub={`FCFA · ${stats.ms.length} vente${stats.ms.length > 1 ? 's' : ''}`} />
            <StatCard colorClass="c2" icon="📉" label="Dépenses"
              value={fmt(stats.tdM)} sub="FCFA" />
            <StatCard colorClass="c3" icon="💼" label="Caisse"
              value={fmt(stats.caisse)}
              sub={stats.report > 0 ? `dont report ${fmt(stats.report)} FCFA` : 'FCFA'} />
            <StatCard colorClass="c4" icon="💹" label="Bénéfice estimé"
              value={fmt(stats.benEstime)}
              sub={`FCFA · ${stats.tvM > 0 ? Math.round(stats.benEstime / stats.tvM * 100) : 0}% de marge`} />
            <StatCard colorClass="c1" icon="🛒" label="Nb ventes"
              value={stats.ms.length} sub="transactions" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="two-col">
            <SCard title="🏆 Top produits du mois">
              <BarChart data={stats.top} />
            </SCard>
            <SCard title={`📆 Ventes par jour — ${fmtMonth(stats.m)}`}>
              <Heatmap days={stats.days} top4={stats.top4} maxDay={stats.maxDay} />
            </SCard>
            <StocksFaibles />
            <CatStats />
            <div style={{ gridColumn: '1 / -1' }}>
              <VentesMoisTable ventes={stats.ms} setPage={setPage} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
