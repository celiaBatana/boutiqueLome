import { useState, useMemo } from 'react'
import { useAeroProduits, useAeroVentes, useAeroDepenses } from '../hooks/useAeroport'
import { StatCard, SCard, Spinner, Empty, Field } from '../components/UI'
import { useDialog } from '../components/Dialog'
import { fmt, today, currentMonth, monthKey, fmtMonth } from '../lib/utils'

const fmtDate = (d) => d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : ''

// Cellule modifiable au clic (nombre)
function EditNum({ value, suffix = '', onSave }) {
  const [edit, setEdit] = useState(false)
  const [val, setVal]   = useState(value)
  const commit = () => { setEdit(false); const n = Number(val) || 0; if (n !== value) onSave(n) }
  if (edit) return (
    <input type="number" value={val} autoFocus style={{ width: 90, padding: '6px 10px' }}
      onChange={e => setVal(e.target.value)} onBlur={commit}
      onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') setEdit(false) }} />
  )
  return (
    <span onClick={() => { setVal(value); setEdit(true) }} title="Cliquer pour modifier"
      style={{ cursor: 'pointer', fontWeight: 700, borderBottom: '1.5px dashed var(--border)' }}>
      {fmt(value)}{suffix}
    </span>
  )
}

export default function Aeroport() {
  const { confirm, alert } = useDialog()
  const { produits, loading: lP, addProduit, updateProduit, deleteProduit } = useAeroProduits()
  const { ventes, loading: lV, addVente, deleteVente } = useAeroVentes()
  const { depenses, loading: lD, addDepense, deleteDepense } = useAeroDepenses()

  const [tab, setTab]   = useState('ventes')
  const [mois, setMois] = useState(currentMonth())

  // formulaires
  const [pNom, setPNom] = useState(''); const [pStock, setPStock] = useState(''); const [pPrix, setPPrix] = useState('')
  const [vDate, setVDate] = useState(today()); const [vPid, setVPid] = useState(''); const [vQty, setVQty] = useState(1); const [vPrix, setVPrix] = useState('')
  const [dDate, setDDate] = useState(today()); const [dDesc, setDDesc] = useState(''); const [dMont, setDMont] = useState('')
  const [saving, setSaving] = useState(false)

  const moisDispos = useMemo(() => {
    const s = new Set([...ventes.map(v => monthKey(v.date)), ...depenses.map(d => monthKey(d.date)), currentMonth()])
    return [...s].filter(Boolean).sort().reverse()
  }, [ventes, depenses])

  const mv = ventes.filter(v => (v.date || '').startsWith(mois)).sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.heure || '').localeCompare(a.heure || ''))
  const md = depenses.filter(d => (d.date || '').startsWith(mois)).sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const totalV = mv.reduce((a, v) => a + (v.total || 0), 0)
  const totalD = md.reduce((a, d) => a + (d.montant || 0), 0)
  const resultat = totalV - totalD

  const choisirProduit = (id) => {
    setVPid(id)
    const p = produits.find(x => x.id === id)
    setVPrix(p ? p.prix : '')
  }

  const handleAddProduit = async () => {
    if (!pNom.trim()) return alert('Entrez un nom de produit.', { icon: '🏷️' })
    setSaving(true)
    try { await addProduit({ nom: pNom, stock: pStock, prix: pPrix }); setPNom(''); setPStock(''); setPPrix('') }
    catch (e) { await alert('Erreur : ' + e.message, { title: 'Erreur', icon: '⚠️' }) }
    setSaving(false)
  }

  const handleAddVente = async () => {
    const p = produits.find(x => x.id === vPid)
    if (!p) return alert('Choisissez un produit.', { icon: '🛍️' })
    const qty = Number(vQty), prix = Number(vPrix)
    if (!qty || qty <= 0) return alert('Quantité invalide.')
    if (qty > p.stock) return alert(`Stock insuffisant ! Restant : ${p.stock}`, { title: 'Stock insuffisant', icon: '📦' })
    setSaving(true)
    try {
      await addVente({ date: vDate, heure: new Date().toTimeString().slice(0, 5), prodId: p.id, prodNom: p.nom, qty, prix, total: qty * prix })
      setVQty(1); setVPid(''); setVPrix('')
    } catch (e) { await alert('Erreur : ' + e.message, { title: 'Erreur', icon: '⚠️' }) }
    finally { setSaving(false) }
  }

  const handleAddDepense = async () => {
    if (!dDesc.trim() || !dMont) return alert('Remplissez la description et le montant.', { icon: '💸' })
    setSaving(true)
    try { await addDepense({ date: dDate, desc: dDesc.trim(), montant: dMont }); setDDesc(''); setDMont('') }
    catch (e) { await alert('Erreur : ' + e.message, { title: 'Erreur', icon: '⚠️' }) }
    setSaving(false)
  }

  if (lP || lV || lD) return <Spinner />

  return (
    <div>
      <div className="topbar">
        <div className="page-title">Boutique aéroport ✈️</div>
        <select value={mois} onChange={e => setMois(e.target.value)} style={{ width: 'auto' }}>
          {moisDispos.map(m => <option key={m} value={m}>{fmtMonth(m)}</option>)}
        </select>
      </div>

      <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 16 }}>
        Espace séparé de la boutique principale — rien ici n'est ajouté aux ventes, stocks ou à la caisse de Lomé.
      </div>

      <div className="stat-grid">
        <StatCard colorClass="c0" icon="💰" label="Ventes" value={fmt(totalV)} sub={`FCFA · ${mv.length} vente${mv.length > 1 ? 's' : ''}`} />
        <StatCard colorClass="c2" icon="💸" label="Dépenses" value={fmt(totalD)} sub={`FCFA · ${md.length} dépense${md.length > 1 ? 's' : ''}`} />
        <StatCard colorClass={resultat >= 0 ? 'c3' : 'c2'} icon="📊" label="Résultat" value={fmt(resultat)} sub="ventes − dépenses" />
      </div>

      <div className="flex-row">
        {[['ventes', '💰 Ventes'], ['produits', '📦 Produits & stock'], ['depenses', '💸 Dépenses']].map(([id, label]) => (
          <button key={id} className={`btn btn-sm ${tab === id ? 'btn-em' : 'btn-outline'}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {/* ───────── VENTES ───────── */}
      {tab === 'ventes' && (
        <>
          <SCard title="Nouvelle vente">
            <div className="form-grid">
              <Field label="Date"><input type="date" value={vDate} onChange={e => setVDate(e.target.value)} /></Field>
              <Field label="Produit">
                <select value={vPid} onChange={e => choisirProduit(e.target.value)}>
                  <option value="">— Choisir —</option>
                  {produits.map(p => <option key={p.id} value={p.id}>{p.nom} (stock : {p.stock})</option>)}
                </select>
              </Field>
              <Field label="Quantité"><input type="number" min="1" value={vQty} onChange={e => setVQty(e.target.value)} /></Field>
              <Field label="Prix unitaire (FCFA)"><input type="number" value={vPrix} onChange={e => setVPrix(e.target.value)} placeholder="0" /></Field>
            </div>
            <div className="flex-row" style={{ marginBottom: 0 }}>
              <button className="btn btn-em" onClick={handleAddVente} disabled={saving}>{saving ? '…' : '✚ Enregistrer la vente'}</button>
              {vPid && vPrix !== '' && <span style={{ fontWeight: 800, color: 'var(--em-d)' }}>Total : {fmt((Number(vQty) || 0) * (Number(vPrix) || 0))} FCFA</span>}
            </div>
          </SCard>

          <div className="scard" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="tw"><table>
              <thead><tr><th>Date</th><th>Produit</th><th>Qté</th><th>Prix</th><th>Total</th><th></th></tr></thead>
              <tbody>
                {mv.length === 0
                  ? <tr><td colSpan={6}><Empty icon="💰" text="Aucune vente ce mois" /></td></tr>
                  : mv.map(v => (
                    <tr key={v.id}>
                      <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(v.date)}</td>
                      <td><strong>{v.prodNom}</strong></td>
                      <td>{v.qty}</td>
                      <td>{fmt(v.prix)}</td>
                      <td style={{ fontWeight: 800, color: 'var(--em-d)' }}>{fmt(v.total)} F</td>
                      <td><button className="btn btn-del btn-xs" onClick={async () => {
                        if (await confirm('Supprimer cette vente ? Le stock sera remis.', { title: 'Supprimer la vente' })) deleteVente(v, true)
                      }}>✕</button></td>
                    </tr>
                  ))}
              </tbody>
            </table></div>
          </div>
        </>
      )}

      {/* ───────── PRODUITS ───────── */}
      {tab === 'produits' && (
        <>
          <SCard title="Ajouter un produit">
            <div className="form-grid">
              <Field label="Nom"><input value={pNom} onChange={e => setPNom(e.target.value)} placeholder="Ex: Sac cuir noir" /></Field>
              <Field label="Stock"><input type="number" min="0" value={pStock} onChange={e => setPStock(e.target.value)} placeholder="0" /></Field>
              <Field label="Prix de vente (FCFA)"><input type="number" value={pPrix} onChange={e => setPPrix(e.target.value)} placeholder="0" /></Field>
            </div>
            <button className="btn btn-em" onClick={handleAddProduit} disabled={saving}>✚ Ajouter</button>
          </SCard>

          <div className="scard" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="tw"><table>
              <thead><tr><th>Produit</th><th>Stock</th><th>Prix</th><th></th></tr></thead>
              <tbody>
                {produits.length === 0
                  ? <tr><td colSpan={4}><Empty icon="📦" text="Aucun produit — ajoutes-en un ci-dessus" /></td></tr>
                  : produits.map(p => (
                    <tr key={p.id}>
                      <td><strong>{p.nom}</strong></td>
                      <td><EditNum value={p.stock || 0} onSave={n => updateProduit(p.id, { stock: n })} /></td>
                      <td><EditNum value={p.prix || 0} suffix=" F" onSave={n => updateProduit(p.id, { prix: n })} /></td>
                      <td><button className="btn btn-del btn-xs" onClick={async () => {
                        if (await confirm(`Supprimer « ${p.nom} » ?`, { title: 'Supprimer le produit' })) deleteProduit(p.id)
                      }}>✕</button></td>
                    </tr>
                  ))}
              </tbody>
            </table></div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 8 }}>Clique sur un stock ou un prix pour le modifier.</div>
        </>
      )}

      {/* ───────── DÉPENSES ───────── */}
      {tab === 'depenses' && (
        <>
          <SCard title="Nouvelle dépense">
            <div className="form-grid">
              <Field label="Date"><input type="date" value={dDate} onChange={e => setDDate(e.target.value)} /></Field>
              <Field label="Description"><input value={dDesc} onChange={e => setDDesc(e.target.value)} placeholder="Ex: Transport, emplacement…" /></Field>
              <Field label="Montant (FCFA)"><input type="number" value={dMont} onChange={e => setDMont(e.target.value)} placeholder="0" /></Field>
            </div>
            <button className="btn btn-em" onClick={handleAddDepense} disabled={saving}>✚ Ajouter</button>
          </SCard>

          <div className="scard" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="tw"><table>
              <thead><tr><th>Date</th><th>Description</th><th>Montant</th><th></th></tr></thead>
              <tbody>
                {md.length === 0
                  ? <tr><td colSpan={4}><Empty icon="💸" text="Aucune dépense ce mois" /></td></tr>
                  : md.map(d => (
                    <tr key={d.id}>
                      <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(d.date)}</td>
                      <td><strong>{d.desc}</strong></td>
                      <td style={{ fontWeight: 800, color: 'var(--coral)' }}>{fmt(d.montant)} F</td>
                      <td><button className="btn btn-del btn-xs" onClick={async () => {
                        if (await confirm('Supprimer cette dépense ?', { title: 'Supprimer la dépense' })) deleteDepense(d.id)
                      }}>✕</button></td>
                    </tr>
                  ))}
              </tbody>
            </table></div>
          </div>
        </>
      )}
    </div>
  )
}
