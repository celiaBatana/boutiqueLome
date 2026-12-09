import { ETAPES, CHART, SOURCES, CONSTATS, SOURCES2, CAS, RECOURS, SRC_RECOURS, AMENDES } from '../data/delais'
import { ENTREES, CHAINES } from '../data/medias'
import { FAMILLES } from '../data/pluralisme'

const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

const mois = (a, b) => (new Date(b) - new Date(a)) / 86400000 / 30.44
const fm = (n) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
const fd = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
const mediane = (a) => { const t = [...a].sort((x, y) => x - y); const m = Math.floor(t.length / 2); return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2 }
const col = (id) => (CHAINES.find(c => c.id === id) || {}).couleur || '#64748b'
const nom = (id) => (CHAINES.find(c => c.id === id) || {}).nom || id
const MES = CAS.map(c => {
  const e = c.entree ? ENTREES.find(x => x.id === c.entree) : null
  const sources = [...(e ? e.sources.slice(0, 2) : []), ...[c.src, c.src2].filter(Boolean)]
  return { ...c, m: mois(c.faits, c.decision), sources }
}).sort((a, b) => b.m - a.m)
const MAXM = Math.max(...MES.map(c => c.m))
const PEC = MES.filter(c => c.mesure.startsWith('Sanction'))
const AVERT = MES.filter(c => !c.mesure.startsWith('Sanction'))
const REC = RECOURS.map(r => ({ ...r, m: mois(r.debut, r.fin) }))
const CA = AMENDES.base / AMENDES.partCE
const PCT = [
  { label: 'Une amende de 50 000 € (jugée non excessive par le Conseil d’État, 2025)', v: AMENDES.partCE * 100, f: 'neutre' },
  { label: 'La plus lourde amende recensée : 200 000 € (2026)', v: AMENDES.max / CA * 100, f: 'neutre' },
  { label: 'Total cumulé des amendes de CNews depuis 2021 : 630 000 €', v: AMENDES.cumul / CA * 100, f: 'neutre' },
  { label: 'Plafond légal en cas de nouvelle violation de la même obligation', v: AMENDES.plafondRecidive * 100, f: 'droite' },
]
const fp = (n) => n.toLocaleString('fr-FR', { maximumFractionDigits: n < 1 ? 2 : 1 })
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
            <dt>Limites</dt><dd>Ce sont des opinions et des propositions, sauf la règle de droit citée. Je n’ai pas trouvé de statistique publique officielle sur le délai moyen entre un manquement et une sanction, ni sur le taux de récidive par chaîne : la mesure ci-dessous est un calcul sur un échantillon de cas, et la récidive n’est pas mesurée.</dd>
          </dl>
          <div className="fn-sources">
            <span>Sources :</span>
            {SOURCES2.map((s, i) => (<a key={i} href={s.url} target="_blank" rel="noopener noreferrer">[{i + 1}] {s.titre} <em>({domaine(s.url)})</em> ↗</a>))}
          </div>
        </article>

        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-etude">📊 Mesure</span><span className="fn-date">2021 – 2026</span><span className="pl-chaine">CNews</span></div>
          <h3>Des amendes à la hauteur ? Montants face au chiffre d’affaires et au plafond légal</h3>
          <p className="pl-constat">Selon le Conseil d’État, une amende de 50 000 € représente environ {fp(AMENDES.partCE * 100)} % du chiffre d’affaires hors taxes de CNews ; la loi permet d’aller jusqu’à {fp(AMENDES.plafondRecidive * 100)} % en cas de nouvelle violation de la même obligation, soit, au même chiffre d’affaires, environ {fp(AMENDES.plafondRecidive * CA / 1e6)} M€ (calcul).</p>
          <figure className="pl-chart">
            <figcaption>En % du chiffre d’affaires annuel de CNews (ordre de grandeur calculé)</figcaption>
            {PCT.map((p, i) => (
              <div className="pl-bar" key={i}>
                <span className="pl-bar-label">{p.label}</span>
                <span className="pl-bar-track"><span className="pl-bar-fill" style={{ width: `${(p.v / 5) * 100}%`, background: (FAMILLES[p.f] || FAMILLES.neutre).couleur }} /></span>
                <strong className="pl-bar-val">≈ {fp(p.v)} %</strong>
              </div>
            ))}
          </figure>
          <dl className="pl-dl">
            <dt>Méthode</dt><dd>Le ratio de 0,11 % est celui que cite le Conseil d’État. J’en déduis un chiffre d’affaires d’environ {fp(CA / 1e6)} M€ et j’y rapporte les autres montants. Les amendes sont celles des entrées de la page Faits ; le cumul de 630 000 € est celui que rapporte Ozap.</dd>
            <dt>Limites</dt><dd>Ordres de grandeur : le chiffre d’affaires exact de chaque exercice n’est pas publié ici, et il a varié. Le plafond de 5 % ne vaut qu’en cas de nouvelle violation de la même obligation. Le cumul s’étale sur plusieurs années, alors que le plafond s’applique par décision. Le Conseil d’État a jugé l’amende de 50 000 € non excessive : ce chiffre montre un rapport d’échelle, pas une illégalité. Que les montants soient « dissuasifs » est une appréciation, que ce calcul éclaire sans la trancher.</dd>
          </dl>
          <div className="fn-sources">
            <span>Sources :</span>
            {AMENDES.sources.map((x, i) => (<a key={i} href={x.url} target="_blank" rel="noopener noreferrer">{x.titre} <em>({domaine(x.url)})</em> ↗</a>))}
          </div>
        </article>

        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-etude">📊 Mesure</span><span className="fn-date">2020 – 2026</span><span className="pl-chaine">Toutes chaînes</span></div>
          <h3>Combien de temps entre la séquence et la décision de l’Arcom ?</h3>
          <p className="pl-constat">Sur {MES.length} décisions dont les deux dates sont publiques, la médiane est de {fm(mediane(MES.map(c => c.m)))} mois : {fm(mediane(AVERT.map(c => c.m)))} mois pour les mises en garde et mises en demeure ({AVERT.length} cas), {fm(mediane(PEC.map(c => c.m)))} mois pour les sanctions financières ({PEC.length} cas).</p>
          <figure className="pl-chart">
            <figcaption>Mois entre la diffusion (ou les faits) et la décision, par cas</figcaption>
            {MES.map(c => (
              <div className="pl-bar" key={c.id}>
                <span className="pl-bar-label" title={`${fd(c.faits)} → ${fd(c.decision)}`}>{nom(c.chaine)} · {c.mesure}<br /><small>{fd(c.faits)} → {fd(c.decision)}</small></span>
                <span className="pl-bar-track"><span className="pl-bar-fill" style={{ width: `${(c.m / MAXM) * 100}%`, background: col(c.chaine) }} /></span>
                <strong className="pl-bar-val">≈ {fm(c.m)} mois</strong>
              </div>
            ))}
          </figure>
          <figure className="pl-chart">
            <figcaption>Ensuite, le recours devant le Conseil d’État (mois entre la décision de l’Arcom et le jugement)</figcaption>
            {REC.map((r, i) => (
              <div className="pl-bar" key={i}>
                <span className="pl-bar-label">{r.label}</span>
                <span className="pl-bar-track"><span className="pl-bar-fill" style={{ width: `${(r.m / 24) * 100}%`, background: col(r.chaine) }} /></span>
                <strong className="pl-bar-val">≈ {fm(r.m)} mois</strong>
              </div>
            ))}
          </figure>
          <dl className="pl-dl">
            <dt>Méthode</dt><dd>Pour chaque cas, nombre de mois entre la date de diffusion (ou des faits) et la date de la décision, quand ces deux dates sont publiques. Pour le recours : entre la décision de l’Arcom et celle du Conseil d’État. Mois arrondis (jours ÷ 30,44).</dd>
            <dt>Limites</dt><dd>Ce n’est pas un délai de « traitement » : l’Arcom intervient après signalement, la chaîne dispose de temps pour présenter ses observations et la procédure est contradictoire, avec un rapporteur indépendant pour les sanctions. Les cas ne sont qu’un échantillon, limité aux dossiers dont les dates sont publiques. Un délai plus long n’est donc pas en soi une défaillance. La date de saisine, qui permettrait de séparer ces étapes, n’est publique que pour peu de cas. Une décision en cours d’année n’est pas comparable à une sanction après mise en demeure préalable.</dd>
          </dl>
          <div className="fn-sources">
            <span>Sources :</span>
            {[...new Map(MES.flatMap(c => c.sources).concat(SRC_RECOURS).map(x => [x.url, x])).values()].map((x, i) => (<a key={i} href={x.url} target="_blank" rel="noopener noreferrer">{x.titre} <em>({domaine(x.url)})</em> ↗</a>))}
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
