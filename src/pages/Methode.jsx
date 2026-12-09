import { useEffect, useMemo, useRef, useState } from 'react'
import { ENTREES, MAJ } from '../data/medias'
import { INDICATEURS } from '../data/pluralisme'

// L'adresse n'est pas écrite en clair dans la page : elle est assemblée au moment où le visiteur la demande
// (ce qui limite le repérage par les robots, sans la cacher à quelqu'un qui envoie un message).
const PARTIES = ['celia.batana', 'gmail.com']
const adresse = () => PARTIES.join('@')

const TYPES = [
  { id: 'erreur', label: 'Signaler une erreur dans une entrée' },
  { id: 'reponse', label: 'Droit de réponse / ajout d’une réponse' },
  { id: 'ajout', label: 'Proposer un fait à ajouter' },
  { id: 'autre', label: 'Autre message' },
]

const fmtMaj = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Methode({ cible, onRetirerCible }) {
  const [type, setType] = useState('erreur')
  const [message, setMessage] = useState('')
  const [lien, setLien] = useState('')
  const [nom, setNom] = useState('')
  const [courriel, setCourriel] = useState('')
  const [envoye, setEnvoye] = useState(false)
  const [copie, setCopie] = useState('')
  const zone = useRef(null)

  // arrivée depuis le bouton « Signaler » d'une entrée : on va au formulaire
  useEffect(() => {
    if (cible) { setType('erreur'); setEnvoye(false); setTimeout(() => zone.current && zone.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }
  }, [cible])

  const nb = useMemo(() => ({ faits: ENTREES.length, fiches: INDICATEURS.length }), [])
  const sujet = `[Observatoire] ${TYPES.find(t => t.id === type).label}${cible ? ` — ${cible.titre}` : ''}`.slice(0, 160)
  const corps = [
    cible ? `Entrée concernée : ${cible.titre}\nLien : ${window.location.origin}${window.location.pathname}?e=${cible.id}\n` : '',
    message.trim(),
    lien.trim() ? `\nSource ou lien : ${lien.trim()}` : '',
    nom.trim() || courriel.trim() ? `\n${nom.trim() ? `Nom : ${nom.trim()}` : ''}${nom.trim() && courriel.trim() ? ' — ' : ''}${courriel.trim() ? `Courriel pour répondre : ${courriel.trim()}` : ''}` : '',
  ].filter(Boolean).join('\n')

  const envoyer = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    setEnvoye(true)
    window.location.href = `mailto:${adresse()}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`
  }
  const copier = async (quoi, texte) => {
    try { await navigator.clipboard.writeText(texte); setCopie(quoi); setTimeout(() => setCopie(''), 1800) } catch { window.prompt('Copie ce texte :', texte) }
  }

  return (
    <>
      <section className="fn-block pl-intro me-intro">
        <h2>Méthode, sources et corrections</h2>
        <p>
          Cet observatoire rassemble des faits publics et sourcés sur les chaînes de télévision et les radios françaises. Voici comment les entrées
          sont choisies, présentées et corrigées. Dernière mise à jour : <strong>{fmtMaj(MAJ)}</strong> ({nb.faits} faits, {nb.fiches} fiches d’analyse).
        </p>
      </section>

      <section className="fn-block me-bloc">
        <h3>Ce qui est recensé</h3>
        <ul>
          <li>Des <strong>décisions officielles</strong> : mises en garde, mises en demeure et sanctions de l’Arcom (ou du CSA avant 2022), décisions de justice, du Conseil d’État.</li>
          <li>Des <strong>rectificatifs et excuses</strong> diffusés par le média lui-même, quand ils sont publiés ou rapportés par une source fiable.</li>
          <li>Des <strong>informations fausses ou trompeuses</strong> établies par une vérification publiée ou par un démenti documenté, avec la réponse du média quand elle existe.</li>
          <li>Des <strong>polémiques documentées</strong>, présentées comme telles, lorsqu’elles ont donné lieu à une saisine, un communiqué ou une décision.</li>
        </ul>
        <p>Ne sont pas recensés : les rumeurs, les propos non sourcés, les opinions, la vie privée des personnes, ni les faits dont la seule source est un message sur un réseau social.</p>
      </section>

      <section className="fn-block me-bloc">
        <h3>Comment les sources sont classées</h3>
        <ol>
          <li><strong>Sources institutionnelles</strong> (Arcom, juridictions, assemblées) : elles établissent qu’une décision a été prise et ce qu’elle dit.</li>
          <li><strong>Presse d’information et presse spécialisée dans les médias</strong> : elles rapportent les faits et les réponses des parties.</li>
          <li><strong>Associations, observatoires et médias critiques</strong> (par exemple Acrimed, Reporters sans frontières, Orient XXI) : leurs analyses sont utiles mais ont un point de vue. Elles sont présentées comme telles, avec la mention « selon… ».</li>
        </ol>
        <p>L’onglet <em>Sources</em> liste tous les liens, classés par type, avec les entrées qui les citent. La source la plus proche du fait est privilégiée (la décision elle-même plutôt qu’un article qui la résume) ; elle n’est pas toujours disponible.</p>
      </section>

      <section className="fn-block me-bloc">
        <h3>Comment les faits sont écrits</h3>
        <ul>
          <li><strong>Une mise en cause n’est pas une condamnation.</strong> Quand aucune décision n’existe, l’entrée le dit.</li>
          <li>Une <strong>mise en garde</strong> ou une <strong>mise en demeure</strong> n’est pas une sanction financière : la mise en demeure en est l’étape qui précède, en cas de nouveau manquement.</li>
          <li>Ce qui vient d’une association ou d’un média critique est introduit par « selon… » et n’est jamais présenté comme établi par une autorité.</li>
          <li>La <strong>réponse ou le recours</strong> du média sont ajoutés quand ils sont connus. Quand on ne sait pas, l’entrée le précise.</li>
        </ul>
      </section>

      <section className="fn-block me-bloc">
        <h3>Les niveaux de preuve de l’onglet Pluralisme</h3>
        <p>Chaque fiche est classée : <strong>Décision officielle</strong> (constat d’une autorité), <strong>Étude chiffrée</strong> (mesure avec méthode publiée) ou <strong>Analyse critique</strong> (point de vue d’une association ou d’un média). Chaque fiche indique sa méthode, ses limites et, quand elle existe, la position de la chaîne ou de la radio concernée.</p>
      </section>

      <section className="fn-block me-bloc">
        <h3>Limites à connaître</h3>
        <ul>
          <li><strong>La page n’est pas exhaustive.</strong> Elle dépend de ce qui a été recensé et publié ; l’absence d’entrée ne veut pas dire qu’il n’y a rien eu.</li>
          <li><strong>Le nombre d’entrées par média n’est pas un classement de fiabilité.</strong> Il reflète les sources trouvées, la visibilité du média et le régulateur, pas la qualité de son information.</li>
          <li>Certaines années ont peu ou pas d’entrées (2010-2012 et 2014-2016 en sont vides). La radio est moins couverte que la télévision, et les mesures comparables sont plus rares pour BFMTV, LCI et franceinfo que pour CNews.</li>
          <li>Les <strong>sujets</strong> affichés sur chaque entrée (Palestine, immigration…) sont attribués par mots-clés : ils peuvent se tromper, et sont corrigés quand ils sont signalés.</li>
          <li>Les résumés sont rédigés à partir des sources citées. Ils peuvent contenir des erreurs : c’est pourquoi chaque entrée renvoie à ses liens.</li>
        </ul>
      </section>

      <section className="fn-block me-bloc">
        <h3>Corrections et droit de réponse</h3>
        <p>Toute erreur de fait signalée avec une source est vérifiée, puis corrigée si elle est confirmée. Une personne ou un média cité peut demander l’ajout de sa réponse ou la correction d’une formulation : l’entrée est modifiée pour en tenir compte quand la demande est étayée. Le formulaire ci-dessous sert à cela.</p>
      </section>

      <section className="fn-block me-bloc" id="contact" ref={zone}>
        <h3>Contact et signalement</h3>
        {cible && (
          <div className="me-cible">
            Entrée concernée : <strong>{cible.titre}</strong>
            <button type="button" onClick={onRetirerCible}>Retirer</button>
          </div>
        )}
        <form className="me-form" onSubmit={envoyer}>
          <label><span>Objet</span>
            <select value={type} onChange={(e) => { setType(e.target.value); setEnvoye(false) }}>
              {TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          <label><span>Votre message <span className="me-req">(obligatoire)</span></span>
            <textarea rows={6} value={message} onChange={(e) => { setMessage(e.target.value); setEnvoye(false) }} required
              placeholder="Qu’est-ce qui est inexact ou manquant ? Précisez la phrase concernée et ce que vous proposez." />
          </label>
          <label><span>Lien vers une source <span className="me-opt">(recommandé)</span></span>
            <input type="url" value={lien} onChange={(e) => setLien(e.target.value)} placeholder="https://…" />
          </label>
          <div className="me-duo">
            <label><span>Nom <span className="me-opt">(facultatif)</span></span>
              <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" />
            </label>
            <label><span>Courriel pour répondre <span className="me-opt">(facultatif)</span></span>
              <input type="email" value={courriel} onChange={(e) => setCourriel(e.target.value)} autoComplete="email" />
            </label>
          </div>
          <div className="me-actions">
            <button type="submit" className="me-ok" disabled={!message.trim()}>Envoyer par courriel</button>
            <span className="me-aide">Ce bouton ouvre votre messagerie avec le message prêt à envoyer.</span>
          </div>
        </form>

        {envoye && (
          <div className="me-apres" role="status">
            <strong>Votre messagerie devrait s’être ouverte.</strong> Sinon, copiez le message et envoyez-le à l’adresse ci-dessous :
            <div className="me-copies">
              <button type="button" onClick={() => copier('adresse', adresse())}>{copie === 'adresse' ? '✓ Adresse copiée' : 'Copier l’adresse'}</button>
              <button type="button" onClick={() => copier('message', `Objet : ${sujet}\n\n${corps}`)}>{copie === 'message' ? '✓ Message copié' : 'Copier le message'}</button>
            </div>
          </div>
        )}
        <p className="me-note">Les messages ne sont pas publiés. Seules les informations que vous saisissez sont envoyées, depuis votre propre messagerie ; elles ne sont ni enregistrées sur ce site ni transmises à un tiers.</p>
      </section>
    </>
  )
}
