import { useMemo } from 'react'
import { ENTREES, MAJ } from '../data/medias'
import { INDICATEURS } from '../data/pluralisme'

const fmtMaj = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Methode() {
  const nb = useMemo(() => ({ faits: ENTREES.length, fiches: INDICATEURS.length }), [])

  return (
    <>
      <section className="fn-block pl-intro me-intro">
        <h2>Méthode, sources et corrections</h2>
        <p>
          Cet observatoire rassemble des faits publics et sourcés sur les chaînes de télévision et les radios françaises. Voici comment les entrées
          sont choisies, présentées et corrigées. Dernière mise à jour : <strong>{fmtMaj(MAJ)}</strong> ({nb.faits} faits, {nb.fiches} fiches d’analyse).
        </p>
      </section>

      <div className="me-layout">
        <div className="me-texte">
      <section id="me-recense" className="fn-block me-bloc">
        <h3>Ce qui est recensé</h3>
        <ul>
          <li>Des <strong>décisions officielles</strong> : mises en garde, mises en demeure et sanctions de l’Arcom (ou du CSA avant 2022), décisions de justice, du Conseil d’État.</li>
          <li>Des <strong>rectificatifs et excuses</strong> diffusés par le média lui-même, quand ils sont publiés ou rapportés par une source fiable.</li>
          <li>Des <strong>informations fausses ou trompeuses</strong> établies par une vérification publiée ou par un démenti documenté, avec la réponse du média quand elle existe.</li>
          <li>Des <strong>pressions sur des journalistes ou des humoristes</strong> (suspensions, licenciements, départs, grèves, campagnes), avec la version de chaque partie et sans conclure à une intention quand aucune décision ne l’établit.</li>
          <li>Des <strong>polémiques documentées</strong>, présentées comme telles, lorsqu’elles ont donné lieu à une saisine, un communiqué ou une décision.</li>
        </ul>
        <p>Ne sont pas recensés : les rumeurs, les propos non sourcés, les opinions, la vie privée des personnes, ni les faits dont la seule source est un message sur un réseau social.</p>
      </section>
      <section id="me-sources" className="fn-block me-bloc">
        <h3>Comment les sources sont classées</h3>
        <ol>
          <li><strong>Sources institutionnelles</strong> (Arcom, juridictions, assemblées) : elles établissent qu’une décision a été prise et ce qu’elle dit.</li>
          <li><strong>Presse d’information et presse spécialisée dans les médias</strong> : elles rapportent les faits et les réponses des parties.</li>
          <li><strong>Associations, observatoires et médias critiques</strong> (par exemple Acrimed, Reporters sans frontières, Orient XXI) : leurs analyses sont utiles mais ont un point de vue. Elles sont présentées comme telles, avec la mention « selon… ».</li>
        </ol>
        <p>L’onglet <em>Sources</em> liste tous les liens, classés par type, avec les entrées qui les citent. La source la plus proche du fait est privilégiée (la décision elle-même plutôt qu’un article qui la résume) ; elle n’est pas toujours disponible.</p>
      </section>
      <section id="me-ecriture" className="fn-block me-bloc">
        <h3>Comment les faits sont écrits</h3>
        <ul>
          <li><strong>Une mise en cause n’est pas une condamnation.</strong> Quand aucune décision n’existe, l’entrée le dit.</li>
          <li>Une <strong>mise en garde</strong> ou une <strong>mise en demeure</strong> n’est pas une sanction financière : la mise en demeure en est l’étape qui précède, en cas de nouveau manquement.</li>
          <li>Ce qui vient d’une association ou d’un média critique est introduit par « selon… » et n’est jamais présenté comme établi par une autorité.</li>
          <li>La <strong>réponse ou le recours</strong> du média sont ajoutés quand ils sont connus. Quand on ne sait pas, l’entrée le précise.</li>
        </ul>
      </section>
      <section id="me-preuve" className="fn-block me-bloc">
        <h3>Le niveau de preuve de chaque fait</h3>
        <p>Chaque entrée porte une pastille qui indique sur quoi elle repose :</p>
        <ul className="me-preuves">
          <li><strong>Décision officielle</strong> : le fait est établi par une décision d’une autorité (Arcom, CSA, juridiction, loi).</li>
          <li><strong>Rapporté par la presse</strong> : le fait est rapporté par la presse ou par le média lui-même (excuses, rectificatif), sans décision officielle.</li>
          <li><strong>Selon une association ou un média critique</strong> : le fait repose surtout sur l’analyse d’une association ou d’un média critique (Acrimed, Arrêt sur images, RSF…). Il est présenté avec « selon… ».</li>
        </ul>
        <p>Ce classement est une appréciation éditoriale, faite entrée par entrée d’après les sources citées. Les sujets (Palestine, immigration…) sont, eux aussi, choisis à la main pour chaque entrée.</p>
      </section>
      <section id="me-pluralisme" className="fn-block me-bloc">
        <h3>Les niveaux de preuve de l’onglet Pluralisme</h3>
        <p>Chaque fiche est classée : <strong>Décision officielle</strong> (constat d’une autorité), <strong>Étude chiffrée</strong> (mesure avec méthode publiée) ou <strong>Analyse critique</strong> (point de vue d’une association ou d’un média). Chaque fiche indique sa méthode, ses limites et, quand elle existe, la position de la chaîne ou de la radio concernée.</p>
      </section>
      <section id="me-limites" className="fn-block me-bloc">
        <h3>Limites à connaître</h3>
        <ul>
          <li><strong>La page n’est pas exhaustive.</strong> Elle dépend de ce qui a été recensé et publié ; l’absence d’entrée ne veut pas dire qu’il n’y a rien eu.</li>
          <li><strong>Le nombre d’entrées par média n’est pas un classement de fiabilité.</strong> Il reflète les sources trouvées, la visibilité du média et le régulateur, pas la qualité de son information.</li>
          <li>Certaines années ont peu ou pas d’entrées (2010-2012 et 2014-2016 en sont vides). La radio est moins couverte que la télévision, et les mesures comparables sont plus rares pour BFMTV, LCI et franceinfo que pour CNews.</li>
                    <li>Les résumés sont rédigés à partir des sources citées. Ils peuvent contenir des erreurs : c’est pourquoi chaque entrée renvoie à ses liens.</li>
        </ul>
      </section>
        </div>
        <aside className="me-toc" aria-label="Sommaire de la page">
          <strong>Sur cette page</strong>
          <ol>
            <li><a href="#me-recense">Ce qui est recensé</a></li>
            <li><a href="#me-sources">Comment les sources sont classées</a></li>
            <li><a href="#me-ecriture">Comment les faits sont écrits</a></li>
            <li><a href="#me-preuve">Le niveau de preuve de chaque fait</a></li>
            <li><a href="#me-pluralisme">Les niveaux de preuve de l’onglet Pluralisme</a></li>
            <li><a href="#me-limites">Limites à connaître</a></li>
          </ol>
        </aside>
      </div>
    </>
  )
}
