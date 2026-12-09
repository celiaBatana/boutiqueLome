import { ETAPES, CHART, SOURCES } from '../data/delais'
import { FAMILLES } from '../data/pluralisme'

const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

export default function Delais() {
  return (
    <>
      <section className="fn-block pl-intro">
        <h2>Délais de traitement des dossiers CNews</h2>
        <p>
          Combien de temps le régulateur met-il à répondre aux demandes visant CNews ? Cette section retrace la chronologie
          du dossier « pluralisme » porté par Reporters sans frontières (RSF), du premier courrier de 2021 à la mise en demeure de juin 2026.
        </p>
        <p className="pl-warn">
          Il s’agit principalement de la lecture de RSF, partie prenante. Je n’ai pas trouvé d’explication publiée de l’Arcom sur ces délais :
          la complexité juridique des dossiers et la hausse du nombre de saisines (112 854 en 2024 contre 31 870 en 2023, d’après un rapport sénatorial) sont des éléments de contexte, pas des justifications établies.
        </p>
      </section>

      <section className="fn-results">
        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-analyse">🧭 Analyse</span><span className="fn-date">2021 – 2026</span><span className="pl-chaine">CNews</span></div>
          <h3>Chronologie</h3>
          <ol className="dl-list">
            {ETAPES.map((e, i) => (
              <li key={i}><strong>{e.date}</strong><span>{e.texte}</span></li>
            ))}
          </ol>
          <figure className="pl-chart">
            <figcaption>{CHART.titre}</figcaption>
            {CHART.series.map((s, i) => (
              <div className="pl-bar" key={i}>
                <span className="pl-bar-label">{s.label}</span>
                <span className="pl-bar-track"><span className="pl-bar-fill" style={{ width: `${Math.min(100, (s.valeur / CHART.max) * 100)}%`, background: (FAMILLES[s.f] || FAMILLES.neutre).couleur }} /></span>
                <strong className="pl-bar-val">≈ {s.valeur} mois</strong>
              </div>
            ))}
          </figure>
          <dl className="pl-dl">
            <dt>Limites</dt><dd>Les durées sont calculées entre des dates publiées (mois arrondis). Elles comparent des étapes de nature différente (courrier, contentieux, décision) et ne disent pas ce qu’aurait été un délai « normal ». La décision de juillet 2024 a été rendue dans le délai fixé par le Conseil d’État.</dd>
          </dl>
          <div className="fn-sources">
            <span>Sources :</span>
            {SOURCES.map((s, i) => (<a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.titre} <em>({domaine(s.url)})</em> ↗</a>))}
          </div>
        </article>
      </section>
    </>
  )
}
