import React, { useState } from 'react'
import { INDICATEURS, NIVEAUX, FAMILLES, RUBRIQUES } from '../data/pluralisme'
import { termes, correspond, surligne } from './fn/utils'
import { indexerIds, SUJETS } from '../data/sujets'

const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }
const fmt = (v, unite) => (unite === '%' ? `${String(v).replace('.', ',')} %` : v.toLocaleString('fr-FR'))

function Chart({ chart }) {
  return (
    <figure className="pl-chart">
      <figcaption>{chart.titre}</figcaption>
      {chart.series.map((s, i) => {
        const w = Math.max(2, Math.min(100, (s.valeur / chart.max) * 100))
        return (
          <div className="pl-bar" key={i}>
            <span className="pl-bar-label">{s.label}</span>
            <span className="pl-bar-track">
              <span className="pl-bar-fill" style={{ width: `${w}%`, background: (FAMILLES[s.f] || FAMILLES.neutre).couleur }} />
            </span>
            <strong className="pl-bar-val">{fmt(s.valeur, chart.unite)}</strong>
          </div>
        )
      })}
    </figure>
  )
}

export default function Pluralisme({ q = '' }) {
  const [niveau, setNiveau] = useState('tous')
  const [sujet, setSujet] = useState('tous')
  const ts = termes(q)
  const texte = (i) => [i.titre, i.constat, i.chaine, i.periode, i.perimetre, i.methode, i.limites, i.position, ...i.sources.map(s => s.titre)].join(' ')
  const base = INDICATEURS.filter(i => correspond(indexerIds(texte(i), i.sujets), ts))
  const sujetsInd = (i) => i.sujets || []
  const parNiveau = base.filter(i => niveau === 'tous' || i.niveau === niveau)
  const liste = parNiveau.filter(i => sujet === 'tous' || sujetsInd(i).includes(sujet))
  const groupes = RUBRIQUES.map(g => ({ ...g, items: g.ids.map(id => liste.find(i => i.id === id)).filter(Boolean) })).filter(g => g.items.length > 0)
  return (
    <>
      <section className="fn-block pl-intro">
        <h2>Pluralisme &amp; traitement de l’information</h2>
        <p>
          Peut-on mesurer qui parle à l’antenne, et comment ? Cette section réunit des mesures publiées, avec leur méthode et leurs limites.
          Les mêmes règles s’appliquent à tous les médias et à tous les camps : quand une autorité a relevé un déséquilibre à droite comme à gauche, les deux figurent.
        </p>
        <div className="pl-niveaux">
          {Object.entries(NIVEAUX).map(([k, v]) => (
            <div key={k} className={`pl-niveau n-${k}`}><strong>{v.icone} {v.label}</strong><span>{v.aide}</span></div>
          ))}
        </div>
        <p className="pl-warn">
          Un déséquilibre mesuré n’est pas une preuve d’intention, et un chiffre ne dit pas comment un sujet est traité.
          Les données comparables pour BFMTV, LCI et franceinfo restent plus rares que pour CNews : elles seront ajoutées dès qu’une source publie la mesure équivalente.
        </p>
      </section>

      <section className="fn-block">
        <div className="fn-cats nomt">
          <button className={`fn-tag ${niveau === 'tous' ? 'on' : ''}`} onClick={() => setNiveau('tous')}>Tous les niveaux <em>{base.length}</em></button>
          {Object.entries(NIVEAUX).map(([k, v]) => (
            <button key={k} className={`fn-tag ${niveau === k ? 'on' : ''}`} onClick={() => setNiveau(niveau === k ? 'tous' : k)}>{v.icone} {v.label} <em>{base.filter(i => i.niveau === k).length}</em></button>
          ))}
        </div>
        <div className="fn-cats">
          <button className={`fn-tag ${sujet === 'tous' ? 'on' : ''}`} onClick={() => setSujet('tous')}>Tous les sujets</button>
          {SUJETS.filter(x => parNiveau.some(i => sujetsInd(i).includes(x.id))).map(x => (
            <button key={x.id} className={`fn-tag ${sujet === x.id ? 'on' : ''}`} onClick={() => setSujet(sujet === x.id ? 'tous' : x.id)}>{x.icone} {x.label} <em>{parNiveau.filter(i => sujetsInd(i).includes(x.id)).length}</em></button>
          ))}
        </div>
        {liste.length > 1 && (
          <details className="pl-som">
            <summary>Sommaire ({liste.length} indicateurs)</summary>
            {groupes.map(g => (
              <div key={g.id}>
                <h4><a href={`#rub-${g.id}`}>{g.titre}</a></h4>
                <ol>{g.items.map(i => <li key={i.id}><a href={`#ind-${i.id}`}>{i.titre}</a> <span>{i.chaine}</span></li>)}</ol>
              </div>
            ))}
          </details>
        )}
      </section>

      {liste.length === 0 && <section className="fn-results"><div className="fn-empty"><strong>Aucun indicateur ne correspond</strong><span>Essaie moins de mots ou change de niveau de preuve.</span></div></section>}
      {groupes.map(g => (
        <React.Fragment key={g.id}>
          <section className="fn-block pl-rub" id={`rub-${g.id}`}>
            <h2>{g.titre} <em>{g.items.length}</em></h2>
            <p>{g.intro}</p>
          </section>
          <section className="fn-results pl-grid">
          {g.items.map(ind => {
            const n = NIVEAUX[ind.niveau]
            return (
              <article key={ind.id} id={`ind-${ind.id}`} className="fn-card pl-card">
                <div className="fn-meta">
                  <span className={`pl-badge n-${ind.niveau}`}>{n.icone} {n.label}</span>
                  <span className="fn-date">{ind.periode}</span>
                  <span className="pl-chaine">{ind.chaine}</span>
                </div>
                <h3>{surligne(ind.titre, ts)}</h3>
                <p className="pl-constat">{surligne(ind.constat, ts)}</p>
                {ind.charts.map((c, i) => <Chart key={i} chart={c} />)}
                <details className="pl-det" open={ts.length > 0}>
                  <summary>Périmètre, méthode et limites</summary>
                <dl className="pl-dl">
                  <dt>Périmètre</dt><dd>{ind.perimetre}</dd>
                  <dt>Méthode</dt><dd>{ind.methode}</dd>
                  <dt>Limites</dt><dd>{ind.limites}</dd>
                  {ind.position && (<><dt>Position / contexte</dt><dd>{ind.position}</dd></>)}
                </dl>
                </details>
                <div className="fn-sources">
                  <span>Sources :</span>
                  {ind.sources.map((s, i) => (
                    <a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.titre} <em>({domaine(s.url)})</em> ↗</a>
                  ))}
                </div>
              </article>
            )
          })}
          </section>
        </React.Fragment>
      ))}
    </>
  )
}
