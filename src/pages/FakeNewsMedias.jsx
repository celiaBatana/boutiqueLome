import { useState, useMemo, useEffect } from 'react'
import { CHAINES, ANNEES, CATEGORIES, ENTREES } from '../data/medias'
import Pluralisme from './Pluralisme'
import Delais from './Delais'
import './fakenews.css'

const fmtDate = (d) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

export default function FakeNewsMedias() {
  const [chaine, setChaine] = useState('cnews')
  const [annee, setAnnee]   = useState('toutes')
  const [cat, setCat]       = useState('toutes')
  const [vue, setVue]       = useState('faits')

  useEffect(() => { document.title = 'Médias & désinformation · Chaînes de TV françaises' }, [])

  const ch = CHAINES.find(c => c.id === chaine)

  const parChaine = useMemo(() => {
    const m = {}
    ENTREES.forEach(e => { m[e.chaine] = (m[e.chaine] || 0) + 1 })
    return m
  }, [])

  const duChaine = ENTREES.filter(e => e.chaine === chaine)
  const parAnnee = (a) => duChaine.filter(e => e.date.startsWith(String(a))).length

  const liste = duChaine
    .filter(e => annee === 'toutes' || e.date.startsWith(String(annee)))
    .filter(e => cat === 'toutes' || e.categorie === cat)
    .sort((a, b) => b.date.localeCompare(a.date))

  // regroupement par année
  const groupes = []
  liste.forEach(e => {
    const y = e.date.slice(0, 4)
    const g = groupes.find(x => x.y === y)
    g ? g.items.push(e) : groupes.push({ y, items: [e] })
  })

  return (
    <div className="fn-page" style={{ '--accent': vue === 'faits' ? ch.couleur : '#4a3fd6' }}>
      <header className="fn-hero">
        <div className="fn-kicker">Observatoire</div>
        <h1>Médias &amp; désinformation</h1>
        <p>
          Faits documentés concernant les chaînes de télévision françaises : informations fausses ou trompeuses,
          sanctions du régulateur, décisions de justice, rectificatifs. Chaque entrée renvoie à ses sources.
        </p>
      </header>

      <nav className="fn-tabs" aria-label="Sections">
        <button className={`fn-tab ${vue === 'faits' ? 'on' : ''}`} onClick={() => setVue('faits')}>🗂️ Faits &amp; décisions</button>
        <button className={`fn-tab ${vue === 'pluralisme' ? 'on' : ''}`} onClick={() => setVue('pluralisme')}>📊 Pluralisme &amp; traitement</button>
        <button className={`fn-tab ${vue === 'delais' ? 'on' : ''}`} onClick={() => setVue('delais')}>⏱️ Délais</button>
      </nav>

      {vue === 'pluralisme' ? <Pluralisme /> : vue === 'delais' ? <Delais /> : (<>
      <section className="fn-block">
        <div className="fn-label">1 · Choisis une chaîne</div>
        <div className="fn-chaines">
          {CHAINES.map(c => (
            <button key={c.id} className={`fn-chaine ${chaine === c.id ? 'on' : ''}`}
              style={{ '--c': c.couleur }} onClick={() => { setChaine(c.id); setAnnee('toutes'); setCat('toutes') }}>
              <span className="fn-dot" />
              {c.nom}
              {parChaine[c.id] ? <em>{parChaine[c.id]}</em> : null}
            </button>
          ))}
        </div>
      </section>

      <section className="fn-block">
        <div className="fn-label">2 · Choisis une année</div>
        <div className="fn-annees">
          <button className={`fn-pill ${annee === 'toutes' ? 'on' : ''}`} onClick={() => setAnnee('toutes')}>
            Toutes <em>{duChaine.length}</em>
          </button>
          {ANNEES.map(a => (
            <button key={a} className={`fn-pill ${annee === a ? 'on' : ''}`} onClick={() => setAnnee(a)}>
              {a} <em>{parAnnee(a)}</em>
            </button>
          ))}
        </div>
        <div className="fn-cats">
          <button className={`fn-tag ${cat === 'toutes' ? 'on' : ''}`} onClick={() => setCat('toutes')}>Tous les types</button>
          {Object.entries(CATEGORIES).map(([k, v]) => (
            <button key={k} className={`fn-tag ${cat === k ? 'on' : ''}`} onClick={() => setCat(k)}>{v.icone} {v.label}</button>
          ))}
        </div>
      </section>

      <section className="fn-results">
        <div className="fn-head">
          <h2><span className="fn-dot big" /> {ch.nom}{annee !== 'toutes' ? ` · ${annee}` : ''}</h2>
          <span className="fn-count">{liste.length} entrée{liste.length > 1 ? 's' : ''}</span>
        </div>

        {liste.length === 0 ? (
          <div className="fn-empty">
            <div style={{ fontSize: 42 }}>🗂️</div>
            <strong>Aucune information renseignée pour l'instant</strong>
            <span>Les entrées sourcées seront ajoutées ici.</span>
          </div>
        ) : groupes.map(g => (
          <div key={g.y} className="fn-year">
            <div className="fn-year-title">{g.y}</div>
            <div className="fn-timeline">
              {g.items.map(e => {
                const c = CATEGORIES[e.categorie] || CATEGORIES.polemique
                return (
                  <article key={e.id} className="fn-card">
                    <div className="fn-meta">
                      <span className="fn-date">{fmtDate(e.date)}</span>
                      <span className={`fn-type t-${e.categorie}`}>{c.icone} {c.label}</span>
                    </div>
                    <h3>{e.titre}</h3>
                    <p>{e.resume}</p>
                    <div className="fn-sources">
                      <span>Sources :</span>
                      {e.sources.map((s, i) => (
                        <a key={i} href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.titre} <em>({domaine(s.url)})</em> ↗
                        </a>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        ))}
      </section>
      </>)}

      <footer className="fn-foot">
        Cette page ne recense que des faits publics et sourcés (décisions du régulateur, jugements, vérifications publiées,
        rectificatifs). Elle n'est pas exhaustive et ne porte aucun jugement sur les personnes. Une erreur ? Signale-la pour correction.
      </footer>
    </div>
  )
}
