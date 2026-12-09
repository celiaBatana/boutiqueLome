import { ETAPES, CHART, SOURCES, CONSTATS, SOURCES2 } from '../data/delais'
import { ENTREES, CHAINES } from '../data/medias'
import { FAMILLES } from '../data/pluralisme'

const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

const SANC = ENTREES.filter(e => e.categorie === 'sanction')
const TOP = Object.entries(SANC.reduce((a, e) => ({ ...a, [e.chaine]: (a[e.chaine] || 0) + 1 }), {}))
  .map(([id, n]) => { const c = CHAINES.find(x => x.id === id) || {}; return { id, n, nom: c.nom || id, couleur: c.couleur || '#64748b' } })
  .sort((a, b) => b.n - a.n)
const ANNEES_REC = `${Math.min(...SANC.map(e => +e.date.slice(0, 4)))} – ${Math.max(...SANC.map(e => +e.date.slice(0, 4)))}`

export default function Delais() {
  return (
    <>
      <section className="fn-block pl-intro">
        <h2>Délais de l’Arcom et récidive</h2>
        <p>
          Le régulateur est-il lent, et les sanctions empêchent-elles la récidive ? Cette section réunit trois choses : ce que disent anciens responsables,
          parlementaires et juristes sur la procédure (toutes chaînes confondues), le nombre de sanctions recensées dans cet observatoire par chaîne,
          et, comme cas détaillé, la chronologie du dossier « pluralisme » de CNews porté par Reporters sans frontières (RSF), de 2021 à juin 2026.
        </p>
        <p className="pl-warn">
          Ces textes sont pour l’essentiel des points de vue (anciens responsables, parlementaires, association partie prenante comme RSF), présentés avec « selon… ».
          Je n’ai pas trouvé d’explication publiée de l’Arcom sur ses délais, ni de statistique officielle : la complexité juridique et la hausse des saisines
          (112 854 en 2024 contre 31 870 en 2023, d’après un rapport sénatorial) sont des éléments de contexte, pas des justifications établies.
        </p>
      </section>

      <section className="fn-results">
        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-analyse">🧭 Analyse</span><span className="fn-date">2022 – 2026</span><span className="pl-chaine">Toutes chaînes</span></div>
          <h3>Procédure lente, sanctions peu dissuasives ? Ce qu’en disent les acteurs</h3>
          <p className="pl-constat">Plusieurs responsables et parlementaires jugent la procédure lourde et la récidive peu freinée ; l’Arcom et les juridictions rappellent le cadre légal et le procès équitable.</p>
          <ol className="dl-list">
            {CONSTATS.map((c, i) => (
              <li key={i}>
                <strong>{c.date}</strong>
                <span>
                  <em>{c.type === 'selon' ? 'Selon ' : ''}{c.qui}.</em> {c.texte}{' '}
                  {c.sources.map(n => (<a key={n} href={SOURCES2[n - 1].url} target="_blank" rel="noopener noreferrer">[{n}]</a>))}
                </span>
              </li>
            ))}
          </ol>
          <dl className="pl-dl">
            <dt>Limites</dt><dd>Ce sont des opinions et des propositions, sauf la règle de droit citée. Je n’ai pas trouvé de statistique publique officielle sur le délai moyen entre un manquement et une sanction, ni sur le taux de récidive par chaîne : sans elle, « lent » et « récidive » restent des appréciations, pas des mesures.</dd>
          </dl>
          <div className="fn-sources">
            <span>Sources :</span>
            {SOURCES2.map((s, i) => (<a key={i} href={s.url} target="_blank" rel="noopener noreferrer">[{i + 1}] {s.titre} <em>({domaine(s.url)})</em> ↗</a>))}
          </div>
        </article>

        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-etude">📊 Décompte</span><span className="fn-date">{ANNEES_REC}</span><span className="pl-chaine">Toutes chaînes</span></div>
          <h3>Sanctions du régulateur recensées dans cet observatoire, par chaîne</h3>
          <p className="pl-constat">{TOP.length ? `${TOP[0].nom} compte ${TOP[0].n} sanctions recensées sur ${ENTREES.filter(e => e.categorie === 'sanction').length} au total.` : ''}</p>
          <figure className="pl-chart">
            <figcaption>Nombre d’entrées de type « Sanction du régulateur », par chaîne</figcaption>
            {TOP.map(t => (
              <div className="pl-bar" key={t.id}>
                <span className="pl-bar-label">{t.nom}</span>
                <span className="pl-bar-track"><span className="pl-bar-fill" style={{ width: `${(t.n / TOP[0].n) * 100}%`, background: t.couleur }} /></span>
                <strong className="pl-bar-val">{t.n}</strong>
              </div>
            ))}
          </figure>
          <dl className="pl-dl">
            <dt>Méthode</dt><dd>Décompte automatique des entrées de la page Faits classées « Sanction du régulateur » (Arcom, ou CSA avant 2022), regroupées par chaîne.</dd>
            <dt>Limites</dt><dd>Ce n’est pas un décompte exhaustif des décisions de l’Arcom : il dépend des entrées recensées ici. Il ne tient pas compte de l’audience, du nombre d’heures d’antenne ni de la gravité des manquements, et ne dit donc pas quelle chaîne est « la pire ». Il montre seulement que les décisions se répètent sur plusieurs années pour certaines chaînes.</dd>
          </dl>
        </article>

        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-analyse">🧭 Analyse</span><span className="fn-date">2021 – 2026</span><span className="pl-chaine">CNews</span></div>
          <h3>Cas détaillé : la chronologie du dossier CNews</h3>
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
