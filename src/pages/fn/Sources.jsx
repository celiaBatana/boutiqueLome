import { useMemo, useState } from 'react'
import { ENTREES, CHAINES } from '../../data/medias'
import { INDICATEURS } from '../../data/pluralisme'
import { SOURCES as SOURCES_DELAIS } from '../../data/delais'
import { indexer } from '../../data/sujets'
import { termes, correspond, surligne, domaine, typeSource, TYPES_SOURCE } from './utils'

// Agrège toutes les sources citées sur la page, dédoublonnées par URL
function toutesLesSources() {
  const m = new Map()
  const add = (s, usage) => {
    const k = s.url
    if (!m.has(k)) m.set(k, { url: s.url, titres: new Set(), usages: [] })
    const o = m.get(k)
    o.titres.add(s.titre)
    o.usages.push(usage)
  }
  ENTREES.forEach(e => e.sources.forEach(s => add(s, { type: 'fait', id: e.id, titre: e.titre, annee: e.date.slice(0, 4), chaine: e.chaine })))
  INDICATEURS.forEach(i => i.sources.forEach(s => add(s, { type: 'indicateur', id: i.id, titre: i.titre, annee: null, chaine: i.chaine })))
  SOURCES_DELAIS.forEach(s => add(s, { type: 'delais', id: 'delais', titre: 'Délais de traitement (CNews)', annee: null, chaine: 'CNews' }))
  return [...m.values()].map(o => ({ ...o, titre: [...o.titres][0], domaine: domaine(o.url), genre: typeSource(o.url) }))
}

export default function Sources({ q, annee, onOuvrir }) {
  const [genre, setGenre] = useState('toutes')
  const [dom, setDom] = useState('toutes')
  const toutes = useMemo(toutesLesSources, [])
  const ts = termes(q)

  const base = toutes.filter(s =>
    (annee === 'toutes' || s.usages.some(u => u.annee === String(annee))) &&
    correspond(indexer(`${s.titre} ${s.url} ${s.usages.map(u => u.titre).join(' ')}`), ts))
  const liste = base.filter(s => (genre === 'toutes' || s.genre === genre) && (dom === 'toutes' || s.domaine === dom))

  const parDomaine = useMemo(() => {
    const m = {}
    base.filter(s => genre === 'toutes' || s.genre === genre).forEach(s => { m[s.domaine] = (m[s.domaine] || 0) + 1 })
    return Object.entries(m).sort((a, b) => b[1] - a[1])
  }, [base, genre])

  const nomChaine = (id) => (CHAINES.find(c => c.id === id) || {}).nom || id

  return (
    <>
      <section className="fn-block pl-intro">
        <h2>Toutes les sources</h2>
        <p>
          {toutes.length} sources distinctes sont citées sur cette page. Filtre par type, par site ou par année, ou utilise la recherche ci-dessus.
          Chaque source indique les entrées qui la citent.
        </p>
        <div className="fn-cats">
          <button className={`fn-tag ${genre === 'toutes' ? 'on' : ''}`} onClick={() => setGenre('toutes')}>Tous les types <em>{base.length}</em></button>
          {Object.entries(TYPES_SOURCE).map(([k, v]) => (
            <button key={k} className={`fn-tag ${genre === k ? 'on' : ''}`} onClick={() => setGenre(k)}>
              {v.icone} {v.label} <em>{base.filter(s => s.genre === k).length}</em>
            </button>
          ))}
        </div>
        <div className="fn-cats">
          <button className={`fn-tag ${dom === 'toutes' ? 'on' : ''}`} onClick={() => setDom('toutes')}>Tous les sites</button>
          {parDomaine.slice(0, 14).map(([d, n]) => (
            <button key={d} className={`fn-tag ${dom === d ? 'on' : ''}`} onClick={() => setDom(dom === d ? 'toutes' : d)}>{d} <em>{n}</em></button>
          ))}
        </div>
        {annee !== 'toutes' && <p className="pl-warn">Filtre année {annee} : seules les sources citées par des faits datés de cette année sont affichées (les indicateurs de l’onglet Pluralisme n’ont pas de date précise).</p>}
      </section>

      <section className="fn-results">
        <div className="fn-head">
          <h2>Sources</h2>
          <span className="fn-count" aria-live="polite">{liste.length} source{liste.length > 1 ? 's' : ''}</span>
        </div>
        {liste.length === 0 && (
          <div className="fn-empty"><strong>Aucune source ne correspond</strong><span>Essaie moins de mots ou retire un filtre.</span></div>
        )}
        <ul className="src-list">
          {liste.sort((a, b) => b.usages.length - a.usages.length || a.domaine.localeCompare(b.domaine)).map(s => {
            const t = TYPES_SOURCE[s.genre]
            return (
              <li key={s.url} className="src-item">
                <div className="src-top">
                  <span className={`src-badge g-${s.genre}`}>{t.icone} {t.label}</span>
                  <span className="src-dom">{s.domaine}</span>
                  <span className="src-n">cité {s.usages.length} fois</span>
                </div>
                <a className="src-titre" href={s.url} target="_blank" rel="noopener noreferrer">{surligne(s.titre, ts)} ↗</a>
                <details className="src-det">
                  <summary>Où est-elle citée ?</summary>
                  <ul>
                    {s.usages.map((u, i) => (
                      <li key={i}>
                        <button className="fn-link" onClick={() => onOuvrir(u)}>
                          {u.annee ? `${u.annee} · ` : ''}{u.chaine && u.type === 'fait' ? `${nomChaine(u.chaine)} · ` : ''}{u.titre}
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
