import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { CHAINES, ANNEES, CATEGORIES, ENTREES, MAJ, PREUVES } from '../data/medias'
import Pluralisme from './Pluralisme'
import Delais from './Delais'
import Proprietaires from './Proprietaires'
import Methode from './Methode'
import Sources from './fn/Sources'
import { SUJETS, sujetsParIds, indexerIds } from '../data/sujets'
import { norm, termes, correspond, surligne, domaine, fmtDate, lireUrl, ecrireUrl } from './fn/utils'
import './fakenews.css'

const ACCENT_NEUTRE = '#4a3fd6'
const ONGLETS = [
  { id: 'faits', ico: '🗂️', label: 'Faits', suite: ' & décisions' },
  { id: 'pluralisme', ico: '📊', label: 'Pluralisme' },
  { id: 'delais', ico: '⏱️', label: 'Délais' },
  { id: 'proprietaires', ico: '🏢', label: 'Propriétaires' },
  { id: 'sources', ico: '🔗', label: 'Sources' },
  { id: 'methode', ico: '📐', label: 'Méthode' },
]
// années sans aucune entrée : inutiles dans les filtres
const ANNEES_UTILES = ANNEES.filter(a => ENTREES.some(e => e.date.startsWith(String(a))))

const texteEntree = (e) => `${e.titre} ${e.resume} ${e.sources.map(s => s.titre).join(' ')}`
// sujets et texte indexé calculés une seule fois par entrée
// sujets choisis à la main dans chaque entrée (champ « sujets »)
const INDEX = new Map(ENTREES.map(e => [e.id, { sujets: sujetsParIds(e.sujets), texte: indexerIds(`${texteEntree(e)} ${(PREUVES[e.preuve] || {}).label || ''}`, e.sujets) }]))

function csv(liste, nomChaine) {
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`
  const lignes = [['date', 'chaine', 'type', 'niveau_de_preuve', 'titre', 'resume', 'sources'].join(',')]
  liste.forEach(e => lignes.push([e.date, nomChaine(e.chaine), CATEGORIES[e.categorie].label, (PREUVES[e.preuve] || {}).label || '', e.titre, e.resume, e.sources.map(s => `${s.titre} <${s.url}>`).join(' | ')].map(q).join(',')))
  return '﻿' + lignes.join('\n')
}

export default function FakeNewsMedias() {
  const init = useMemo(lireUrl, [])
  const [vue, setVue]       = useState(['faits', 'pluralisme', 'delais', 'proprietaires', 'sources', 'methode'].includes(init.v) ? init.v : 'faits')
  const [chaine, setChaine] = useState(init.c)
  const [annee, setAnnee]   = useState(init.a === 'toutes' ? 'toutes' : Number(init.a))
  const [cat, setCat]       = useState(init.t)
  const [sujet, setSujet]   = useState(init.s)
  const [preuve, setPreuve] = useState(init.p)
  const [q, setQ]           = useState(init.q)
  const [ordre, setOrdre]   = useState(init.o)
  const [grp, setGrp]       = useState(init.g === 'annee' ? 'annee' : 'partie') // regroupement : par année ou par partie
  const [ouvert, setOuvert] = useState(() => new Set())
  const [copie, setCopie]   = useState('')
  const [haut, setHaut]     = useState(false)
  const [cible, setCible]   = useState(init.e)
  const [panneau, setPanneau] = useState(false) // panneau de filtres (mobile)
  const champ = useRef(null)

  // panneau de filtres : Échap pour fermer, pas de défilement de la page derrière, fermé si l'écran s'élargit
  useEffect(() => {
    if (!panneau) return undefined
    const mq = window.matchMedia('(min-width: 641px)')
    const ferme = () => setPanneau(false)
    const touche = (e) => { if (e.key === 'Escape') ferme() }
    const avant = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', touche)
    mq.addEventListener('change', ferme)
    return () => { document.body.style.overflow = avant; window.removeEventListener('keydown', touche); mq.removeEventListener('change', ferme) }
  }, [panneau])
  useEffect(() => { document.title = 'Médias & désinformation · observatoire des faits documentés' }, [])
  useEffect(() => { ecrireUrl({ v: vue, c: chaine, a: annee, t: cat, s: sujet, p: preuve, q, o: ordre, g: grp }) }, [vue, chaine, annee, cat, sujet, preuve, q, ordre, grp])

  // raccourci « / » pour chercher, bouton retour en haut
  useEffect(() => {
    const clavier = (ev) => {
      if (ev.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { ev.preventDefault(); champ.current?.focus() }
      if (ev.key === 'Escape' && document.activeElement === champ.current) { setQ(''); champ.current.blur() }
    }
    const defile = () => setHaut(window.scrollY > 600)
    window.addEventListener('keydown', clavier); window.addEventListener('scroll', defile, { passive: true })
    return () => { window.removeEventListener('keydown', clavier); window.removeEventListener('scroll', defile) }
  }, [])

  // lien direct vers une entrée (?e=id)
  useEffect(() => {
    if (!cible) return
    const e = ENTREES.find(x => x.id === cible)
    if (e) { setVue('faits'); setChaine('toutes'); setAnnee('toutes'); setCat('toutes'); setSujet('tous'); setQ(''); setOuvert(o => new Set(o).add(e.id)) }
    const t = setTimeout(() => {
      const el = document.getElementById(`e-${cible}`)
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('fn-flash') }
      setCible('')
    }, 150)
    return () => clearTimeout(t)
  }, [cible])

  const nomChaine = useCallback((id) => (CHAINES.find(c => c.id === id) || {}).nom || id, [])
  const ts = termes(q)
  const ch = CHAINES.find(c => c.id === chaine)
  const accent = vue === 'faits' && ch ? ch.couleur : ACCENT_NEUTRE

  // filtrage « à facettes » : chaque compteur ignore son propre filtre
  const filtrer = useCallback((ignore) => ENTREES.filter(e =>
    (ignore === 'chaine' || chaine === 'toutes' || e.chaine === chaine) &&
    (ignore === 'annee'  || annee === 'toutes' || e.date.startsWith(String(annee))) &&
    (ignore === 'cat'    || cat === 'toutes' || e.categorie === cat) &&
    (ignore === 'preuve' || preuve === 'toutes' || e.preuve === preuve) &&
    (ignore === 'sujet'  || sujet === 'tous' || INDEX.get(e.id).sujets.some(x => x.id === sujet)) &&
    correspond(INDEX.get(e.id).texte, ts)), [chaine, annee, cat, sujet, preuve, q]) // eslint-disable-line

  const liste = useMemo(() => filtrer().sort((a, b) => ordre === 'recent' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)), [filtrer, ordre])
  const cChaine = useMemo(() => { const m = {}; filtrer('chaine').forEach(e => { m[e.chaine] = (m[e.chaine] || 0) + 1 }); return m }, [filtrer])
  const cAnnee  = useMemo(() => { const m = {}; filtrer('annee').forEach(e => { const y = e.date.slice(0, 4); m[y] = (m[y] || 0) + 1 }); return m }, [filtrer])
  const cCat    = useMemo(() => { const m = {}; filtrer('cat').forEach(e => { m[e.categorie] = (m[e.categorie] || 0) + 1 }); return m }, [filtrer])
  const cPreuve = useMemo(() => { const m = {}; filtrer('preuve').forEach(e => { m[e.preuve] = (m[e.preuve] || 0) + 1 }); return m }, [filtrer])
  const cSujet  = useMemo(() => { const m = {}; filtrer('sujet').forEach(e => INDEX.get(e.id).sujets.forEach(x => { m[x.id] = (m[x.id] || 0) + 1 })); return m }, [filtrer])
  const totalChaines = Object.values(cChaine).reduce((a, b) => a + b, 0)
  const maxAnnee = Math.max(1, ...Object.values(cAnnee))

  // Regroupement : par année (frise) ou par partie, dans l'ordre d'une démonstration
  const PARTIES = [
    { id: 'erreurs', titre: 'Erreurs, fausses informations et rectificatifs', aide: 'Ce que des chaînes ont diffusé de faux ou d’inexact, et ce qu’elles ont corrigé.' },
    { id: 'regulateur', titre: 'Ce que l’Arcom a sanctionné', aide: 'Avertissements, mises en demeure et amendes du régulateur.' },
    { id: 'justice', titre: 'Décisions de justice', aide: 'Condamnations et arrêts, y compris du Conseil d’État.' },
    { id: 'pressions', titre: 'Pressions sur les journalistes et les humoristes', aide: 'Suspensions, licenciements, départs, grèves et campagnes.' },
    { id: 'polemiques', titre: 'Autres polémiques documentées', aide: 'Cas qui ont donné lieu à une saisine, un communiqué ou un débat public, sans décision.' },
  ]
  const partieDe = (e) => (e.sujets || []).includes('presse-libre') ? 'pressions'
    : e.categorie === 'sanction' ? 'regulateur'
    : e.categorie === 'condamnation' ? 'justice'
    : (e.categorie === 'fausse-info' || e.categorie === 'rectificatif') ? 'erreurs' : 'polemiques'
  const groupes = []
  if (grp === 'partie') {
    PARTIES.forEach(p => { const items = liste.filter(e => partieDe(e) === p.id); if (items.length) groupes.push({ y: p.id, titre: p.titre, aide: p.aide, items }) })
  } else {
    liste.forEach(e => {
      const y = e.date.slice(0, 4)
      const g = groupes.find(x => x.y === y)
      g ? g.items.push(e) : groupes.push({ y, titre: y, items: [e] })
    })
  }
  const nbFiltres = (chaine !== 'toutes') + (annee !== 'toutes') + (cat !== 'toutes') + (sujet !== 'tous') + (preuve !== 'toutes')
  const filtresActifs = chaine !== 'toutes' || annee !== 'toutes' || cat !== 'toutes' || sujet !== 'tous' || preuve !== 'toutes' || q
  const reinit = () => { setChaine('toutes'); setAnnee('toutes'); setCat('toutes'); setSujet('tous'); setPreuve('toutes'); setQ('') }

  const copier = async (id) => {
    const lien = `${window.location.origin}${window.location.pathname}?e=${id}`
    try { await navigator.clipboard.writeText(lien); setCopie(id); setTimeout(() => setCopie(''), 1800) } catch { window.prompt('Copie ce lien :', lien) }
  }
  const exporter = () => {
    const url = URL.createObjectURL(new Blob([csv(liste, nomChaine)], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a'); a.href = url; a.download = 'medias-faits.csv'; a.click(); URL.revokeObjectURL(url)
  }
  const bascule = (id) => setOuvert(o => { const n = new Set(o); n.has(id) ? n.delete(id) : n.add(id); return n })

  // ouverture d'un usage depuis l'onglet Sources
  const ouvrir = (u) => {
    if (u.type === 'fait') setCible(u.id)
    else { setVue(u.type === 'delais' ? 'delais' : 'pluralisme'); setQ(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }

  const peutChercher = vue !== 'delais' && vue !== 'methode' && vue !== 'proprietaires'

  return (
    <div className="fn-page" style={{ '--accent': accent }}>
      <a className="fn-skip" href="#fn-contenu">Aller au contenu</a>
      <header className="fn-hero">
        <div className="fn-kicker">Observatoire</div>
        <h1>Médias &amp; désinformation</h1>
        <p>
          Un observatoire des faits documentés sur les chaînes de télévision et les radios françaises, chacun avec ses sources.
          <strong> Faits</strong> : fausses informations, sanctions, condamnations, pressions sur les journalistes.
          <strong> Pluralisme</strong> : études et mesures. <strong>Délais</strong> : ce que fait (ou tarde à faire) l’Arcom.
          <strong> Propriétaires</strong> : qui détient quoi.
        </p>
        <div className="fn-chiffres">
          <span><strong>{ENTREES.length}</strong> faits</span>
          <span><strong>{new Set(ENTREES.map(e => e.chaine)).size}</strong> médias</span>
          <span><strong>{ANNEES[0]}–{ANNEES[ANNEES.length - 1]}</strong></span>
          <span>mis à jour le <strong>{new Date(`${MAJ}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></span>
        </div>
      </header>

      <div className="fn-sticky">
        <nav className="fn-tabs" aria-label="Sections">
          {ONGLETS.map(o => (
            <button key={o.id} className={`fn-tab ${vue === o.id ? 'on' : ''}`} aria-current={vue === o.id ? 'page' : undefined} onClick={() => { setVue(o.id); setPanneau(false) }}><span className="fn-ico" aria-hidden="true">{o.ico}</span>{o.label}{o.suite && <span className="fn-suite">{o.suite}</span>}</button>
          ))}
        </nav>
        {peutChercher && (<>
          <div className="fn-search">
            <span aria-hidden="true">🔍</span>
            <input ref={champ} type="search" value={q} onChange={e => setQ(e.target.value)}
              placeholder={vue === 'sources' ? 'Chercher une source, un site…' : 'Rechercher : Palestine, Arcom, amende…'}
              aria-label="Rechercher" />
            {q && <button className="fn-x" onClick={() => setQ('')} aria-label="Effacer la recherche">✕</button>}
            {vue === 'faits' && (
              <button type="button" className={`fn-filtres-btn ${nbFiltres ? 'on' : ''}`} onClick={() => setPanneau(true)} aria-haspopup="dialog" aria-expanded={panneau}>
                <span aria-hidden="true">☰</span> Filtres{nbFiltres ? <em>{nbFiltres}</em> : null}
              </button>
            )}
          </div>
          {vue === 'faits' && nbFiltres > 0 && (
            <div className="fn-actifs" aria-label="Filtres actifs">
              {chaine !== 'toutes' && <button className="fn-actif" onClick={() => setChaine('toutes')}>{(CHAINES.find(c => c.id === chaine) || {}).nom} <span aria-hidden="true">✕</span><span className="fn-sr">retirer</span></button>}
              {annee !== 'toutes' && <button className="fn-actif" onClick={() => setAnnee('toutes')}>{annee} <span aria-hidden="true">✕</span><span className="fn-sr">retirer</span></button>}
              {cat !== 'toutes' && <button className="fn-actif" onClick={() => setCat('toutes')}>{CATEGORIES[cat].label} <span aria-hidden="true">✕</span><span className="fn-sr">retirer</span></button>}
              {preuve !== 'toutes' && <button className="fn-actif" onClick={() => setPreuve('toutes')}>{PREUVES[preuve].label} <span aria-hidden="true">✕</span><span className="fn-sr">retirer</span></button>}
              {sujet !== 'tous' && <button className="fn-actif" onClick={() => setSujet('tous')}>{(SUJETS.find(x => x.id === sujet) || {}).label} <span aria-hidden="true">✕</span><span className="fn-sr">retirer</span></button>}
            </div>
          )}
        </>)}
      </div>

      <main id="fn-contenu" className={vue === 'faits' ? 'fn-main-faits' : undefined}>
      {vue === 'pluralisme' && <Pluralisme q={q} />}
      {vue === 'delais' && <Delais />}
      {vue === 'proprietaires' && <Proprietaires />}
      {vue === 'methode' && <Methode />}
      {vue === 'sources' && <Sources q={q} annee={annee} onOuvrir={ouvrir} />}

      {vue === 'faits' && (<>
        <section className={`fn-block fn-filtres ${panneau ? 'ouvert' : ''}`} role={panneau ? 'dialog' : undefined} aria-modal={panneau ? 'true' : undefined} aria-label="Filtres">
          <div className="fn-feuille-tete">
            <strong>Filtres</strong>
            <button type="button" className="fn-feuille-x" onClick={() => setPanneau(false)} aria-label="Fermer les filtres">✕</button>
          </div>
          <div className="fn-label">Chaîne</div>
          <div className="fn-chaines">
            <button className={`fn-chaine ${chaine === 'toutes' ? 'on' : ''}`} style={{ '--c': ACCENT_NEUTRE }} onClick={() => setChaine('toutes')}>
              Toutes <em>{totalChaines}</em>
            </button>
            {[['Télévision', c => c.support !== 'radio'], ['Radio', c => c.support === 'radio']].map(([titre, test]) => {
              const liste = CHAINES.filter(c => test(c) && (cChaine[c.id] || chaine === c.id))
              if (!liste.length) return null
              return (
                <React.Fragment key={titre}>
                  <span className="fn-groupe">{titre}</span>
                  {liste.map(c => (
                    <button key={c.id} className={`fn-chaine ${chaine === c.id ? 'on' : ''}`} style={{ '--c': c.couleur }} onClick={() => setChaine(chaine === c.id ? 'toutes' : c.id)}>
                      <span className="fn-dot" />{c.nom}<em>{cChaine[c.id] || 0}</em>
                    </button>
                  ))}
                </React.Fragment>
              )
            })}
          </div>

          <div className="fn-label sp">Année</div>
          <div className="fn-annees fn-annees-h">
            <button className={`fn-pill ${annee === 'toutes' ? 'on' : ''}`} onClick={() => setAnnee('toutes')}>Toutes</button>
            {ANNEES_UTILES.map(a => {
              const n = cAnnee[a] || 0
              return (
                <button key={a} className={`fn-pill fn-an ${annee === a ? 'on' : ''}`} disabled={!n && annee !== a} onClick={() => setAnnee(annee === a ? 'toutes' : a)} title={`${n} entrée${n > 1 ? 's' : ''}`}>
                  <span>{a}</span><em>{n}</em>
                  <i className="fn-histo" style={{ width: `${(n / maxAnnee) * 100}%` }} />
                </button>
              )
            })}
          </div>

          <div className="fn-label sp">Type</div>
          <div className="fn-cats nomt">
            <button className={`fn-tag ${cat === 'toutes' ? 'on' : ''}`} onClick={() => setCat('toutes')}>Tous les types</button>
            {Object.entries(CATEGORIES).map(([k, v]) => (
              <button key={k} className={`fn-tag ${cat === k ? 'on' : ''}`} onClick={() => setCat(cat === k ? 'toutes' : k)}>
                {v.icone} {v.label} <em>{cCat[k] || 0}</em>
              </button>
            ))}
          </div>

          <div className="fn-label sp">Niveau de preuve</div>
          <div className="fn-cats nomt">
            <button className={`fn-tag ${preuve === 'toutes' ? 'on' : ''}`} onClick={() => setPreuve('toutes')}>Tous</button>
            {Object.entries(PREUVES).map(([k, v]) => (
              <button key={k} className={`fn-tag ${preuve === k ? 'on' : ''}`} title={v.aide} onClick={() => setPreuve(preuve === k ? 'toutes' : k)}>
                {v.label} <em>{cPreuve[k] || 0}</em>
              </button>
            ))}
          </div>

          <div className="fn-label sp">Sujet</div>
          <div className="fn-cats nomt">
            <button className={`fn-tag ${sujet === 'tous' ? 'on' : ''}`} onClick={() => setSujet('tous')}>Tous les sujets</button>
            {SUJETS.filter(x => cSujet[x.id] || sujet === x.id).map(x => (
              <button key={x.id} className={`fn-tag ${sujet === x.id ? 'on' : ''}`} onClick={() => setSujet(sujet === x.id ? 'tous' : x.id)}>
                {x.icone} {x.label} <em>{cSujet[x.id] || 0}</em>
              </button>
            ))}
          </div>

          <div className="fn-feuille-pied">
            <button type="button" className="fn-feuille-reinit" onClick={reinit} disabled={!filtresActifs}>Réinitialiser</button>
            <button type="button" className="fn-feuille-ok" onClick={() => setPanneau(false)}>Voir {liste.length} entrée{liste.length > 1 ? 's' : ''}</button>
          </div>
        </section>

        <section className="fn-results">
          <div className="fn-head">
            <h2><span className="fn-dot big" /> {chaine === 'toutes' ? 'Toutes les chaînes' : ch.nom}{annee !== 'toutes' ? ` · ${annee}` : ''}</h2>
            <span className="fn-count" aria-live="polite">{liste.length} entrée{liste.length > 1 ? 's' : ''}</span>
          </div>
          <div className="fn-outils">
            <label>Regrouper par
              <select value={grp} onChange={e => setGrp(e.target.value)}>
                <option value="partie">Type de fait</option>
                <option value="annee">Année</option>
              </select>
            </label>
            <label>Tri
              <select value={ordre} onChange={e => setOrdre(e.target.value)}>
                <option value="recent">Plus récent d’abord</option>
                <option value="ancien">Plus ancien d’abord</option>
              </select>
            </label>
            <button className="fn-btn" onClick={() => setOuvert(ouvert.size ? new Set() : new Set(liste.map(e => e.id)))}>{ouvert.size ? 'Replier tout' : 'Déplier tout'}</button>
            <button className="fn-btn" onClick={exporter} disabled={!liste.length}>⬇ Exporter (CSV)</button>
            {filtresActifs && <button className="fn-btn ghost" onClick={reinit}>Réinitialiser les filtres</button>}
          </div>

          {liste.length === 0 ? (
            <div className="fn-empty">
              <div style={{ fontSize: 42 }}>🗂️</div>
              <strong>Aucune entrée ne correspond</strong>
              <span>{q ? 'Essaie moins de mots, ou retire un filtre.' : 'Les entrées sourcées seront ajoutées ici.'}</span>
              {filtresActifs && <button className="fn-btn" onClick={reinit}>Réinitialiser les filtres</button>}
            </div>
          ) : groupes.map(g => (
            <div key={g.y} className="fn-year">
              <div className="fn-year-title">{g.titre} <small>{g.items.length}</small></div>
              {g.aide && <p className="fn-year-aide">{g.aide}</p>}
              <div className="fn-timeline">
                {g.items.map(e => {
                  const c = CATEGORIES[e.categorie] || CATEGORIES.polemique
                  const col = (CHAINES.find(x => x.id === e.chaine) || {}).couleur
                  const long = e.resume.length > 300
                  const deplie = !long || ouvert.has(e.id) || ts.length > 0
                  return (
                    <article key={e.id} id={`e-${e.id}`} className="fn-card" onAnimationEnd={ev => ev.currentTarget.classList.remove('fn-flash')}>
                      <div className="fn-meta">
                        <span className="fn-date">{fmtDate(e.date)}</span>
                        {chaine === 'toutes' && <button className="fn-chip" style={{ '--c': col }} onClick={() => setChaine(e.chaine)} title="Filtrer sur cette chaîne"><span className="fn-dot" />{nomChaine(e.chaine)}</button>}
                        <span className={`fn-type t-${e.categorie}`}>{c.icone} {c.label}</span>
                        {PREUVES[e.preuve] && <span className={`fn-preuve p-${e.preuve}`} title={PREUVES[e.preuve].aide}>{PREUVES[e.preuve].label}</span>}
                        <button className="fn-perma" onClick={() => copier(e.id)} aria-label="Copier le lien vers cette entrée">{copie === e.id ? '✓ Lien copié' : '🔗'}</button>
                      </div>
                      <h3>{surligne(e.titre, ts)}</h3>
                      <p className={deplie ? '' : 'fn-clamp'}>{surligne(e.resume, ts)}</p>
                      {long && ts.length === 0 && <button className="fn-more" onClick={() => bascule(e.id)}>{deplie ? 'Réduire' : 'Lire la suite'}</button>}
                      <div className="fn-tags">
                        {INDEX.get(e.id).sujets.map(x => (
                          <button key={x.id} className={`fn-sujet ${sujet === x.id ? 'on' : ''}`} onClick={() => setSujet(sujet === x.id ? 'tous' : x.id)} title="Filtrer sur ce sujet">{x.icone} {x.label}</button>
                        ))}
                      </div>
                      <details className="fn-src" open={ts.length > 0 || undefined}>
                        <summary>Sources ({e.sources.length}) <span>{[...new Set(e.sources.map(s => domaine(s.url)))].join(', ')}</span></summary>
                        <div className="fn-sources">
                          {e.sources.map((s, i) => (
                            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.titre} <em>({domaine(s.url)})</em> ↗</a>
                          ))}
                        </div>
                      </details>
                    </article>
                  )
                })}
              </div>
            </div>
          ))}
        </section>
      </>)}
      </main>

      <footer className="fn-foot">
        Cette page ne recense que des faits publics et sourcés (décisions du régulateur, jugements, vérifications publiées,
        rectificatifs). Elle n'est pas exhaustive et ne porte aucun jugement sur les personnes. Une mise en cause n’est pas une condamnation :
        quand aucune décision n’est connue, l’entrée le dit. La méthode est expliquée dans l’onglet Méthode.
      </footer>

      {haut && <button className="fn-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Retour en haut">↑</button>}
    </div>
  )
}
