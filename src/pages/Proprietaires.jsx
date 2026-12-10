import { LIGNES, SRC, MILLIARDAIRES, SRC_MILL } from '../data/proprietaires'

const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

export default function Proprietaires() {
  return (
    <>
      <section className="fn-block pl-intro">
        <h2>Qui possède les chaînes et les radios ?</h2>
        <p>
          Les actionnaires de référence des principaux groupes de télévision et de radio, tels que les rapportent des sources publiées en 2026.
          Connaître le propriétaire d’un média ne dit rien, à soi seul, de ce qui est diffusé : cette page ne mesure aucune influence éditoriale.
        </p>
        <p className="pl-warn">
          Les parts de capital changent selon la source et la date, et je n’ai pas trouvé de source officielle consultable pour tout le tableau : les sources ci-dessous sont des synthèses de presse ou de sites spécialisés.
          Les chiffres sont à vérifier dans les documents d’enregistrement des groupes avant tout usage important.
        </p>
      </section>

      <section className="fn-results">
        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-analyse">💶 Concentration</span><span className="fn-date">Consulté le 10 déc. 2026</span><span className="pl-chaine">Presse, télévision et radio</span></div>
          <h3>« Dix milliardaires possèdent les médias » : que mesure ce chiffre ?</h3>
          <p>{MILLIARDAIRES.intro}</p>
          <div className="pr-liste">
            {MILLIARDAIRES.reperes.map((r, i) => (
              <div className="pr-ligne" key={i}>
                <div className="pr-medias"><strong>{r.quoi}</strong></div>
                <div className="pr-qui"><strong>{r.chiffre}</strong><span>{r.qui}</span>
                  <small><a href={SRC_MILL[r.src].url} target="_blank" rel="noopener noreferrer">{domaine(SRC_MILL[r.src].url)} ↗</a></small>
                </div>
              </div>
            ))}
          </div>
          <dl className="pl-dl">
            <dt>Pour vérifier</dt>
            <dd><ul>{MILLIARDAIRES.verifier.map(v => (<li key={v.k}><a href={SRC_MILL[v.k].url} target="_blank" rel="noopener noreferrer">{SRC_MILL[v.k].titre} ↗</a> — {v.note}</li>))}</ul></dd>
            <dt>Limites</dt><dd>{MILLIARDAIRES.limites}</dd>
          </dl>
        </article>
        <article className="fn-card pl-card">
          <div className="fn-meta"><span className="pl-badge n-analyse">🏢 Propriété</span><span className="fn-date">Consulté le 9 déc. 2026</span><span className="pl-chaine">Télévision et radio</span></div>
          <h3>Actionnaires de référence, par groupe</h3>
          <div className="pr-liste">
            {LIGNES.map((l, i) => (
              <div className="pr-ligne" key={i}>
                <div className="pr-medias"><strong>{l.medias}</strong><span>{l.groupe}</span></div>
                <div className="pr-qui"><strong>{l.actionnaire}</strong><span>{l.detail}</span>
                  <small>{l.src.map(k => (<a key={k} href={SRC[k].url} target="_blank" rel="noopener noreferrer">{domaine(SRC[k].url)} ↗</a>))}</small>
                </div>
              </div>
            ))}
          </div>
          <dl className="pl-dl">
            <dt>Concentration</dt><dd>D’après L’Essentiel de l’Éco, TF1, M6, Canal+ et CMA Media contrôlent 16 des 26 chaînes nationales de la TNT et près de 60 % de l’audience télévisée ; M6, NRJ Group, Lagardère et CMA Media détiennent plus de la moitié des chaînes de radio privées. L’article cite un document sans le nommer : le chiffre est à recouper.</dd>
            <dt>Limites</dt><dd>Un propriétaire n’est pas un directeur de la rédaction : les chartes, sociétés de journalistes et conventions avec l’Arcom encadrent l’indépendance de l’information. Plusieurs groupes détiennent aussi de la presse écrite et d’autres activités, non détaillées ici. Cette page ne porte aucun jugement sur les personnes citées.</dd>
          </dl>
          <div className="fn-sources">
            <span>Sources :</span>
            {Object.values(SRC).map((s, i) => (<a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.titre} <em>({domaine(s.url)})</em> ↗</a>))}
          </div>
        </article>
      </section>
    </>
  )
}
