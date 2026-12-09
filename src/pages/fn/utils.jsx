// Utilitaires partagés de la page /fakenewsMedias
export const norm = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').toLowerCase()

export const termes = (q) => norm(q).split(/\s+/).filter(t => t.length > 1 || /\d/.test(t))

// Tous les termes doivent apparaître (ET), sans tenir compte des accents ni de la casse
export const correspond = (texte, ts) => {
  if (!ts.length) return true
  const n = norm(texte)
  return ts.every(t => n.includes(t))
}

const CLASSES = { a: 'aàâä', c: 'cç', e: 'eéèêë', i: 'iîï', o: 'oôö', u: 'uùûü', y: 'yÿ' }
const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const motif = (t) => [...t].map(ch => (CLASSES[ch] ? `[${CLASSES[ch]}]` : esc(ch))).join('')

// Surligne les termes de recherche dans un texte (renvoie des nœuds React)
export function surligne(texte, ts) {
  if (!ts.length || !texte) return texte
  const re = new RegExp(`(${ts.map(motif).join('|')})`, 'gi')
  return texte.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}

export const domaine = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

export const fmtDate = (d) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

// Type de source, déduit du domaine
export const TYPES_SOURCE = {
  institution: { label: 'Autorité / institution', icone: '⚖️' },
  association: { label: 'Association / étude',    icone: '🔎' },
  presse:      { label: 'Presse / autre',          icone: '📰' },
}
const INSTITUTIONS = ['arcom.fr', 'conseil-etat.fr', 'legifrance.gouv.fr', 'vie-publique.fr', 'assemblee-nationale.fr', 'senat.fr', 'merlin.obs.coe.int', 'ined.fr', 'reutersinstitute.politics.ox.ac.uk']
const ASSOCIATIONS = ['rsf.org', 'acrimed.org', 'jean-jaures.org', 'veriangroup.com']
export const typeSource = (url) => {
  const d = domaine(url)
  if (INSTITUTIONS.some(x => d === x || d.endsWith('.' + x))) return 'institution'
  if (ASSOCIATIONS.some(x => d === x || d.endsWith('.' + x))) return 'association'
  return 'presse'
}

// URL de la page : états partagés dans la query string
export const lireUrl = () => {
  const p = new URLSearchParams(window.location.search)
  return { v: p.get('v') || 'faits', c: p.get('c') || 'toutes', a: p.get('a') || 'toutes', t: p.get('t') || 'toutes', q: p.get('q') || '', e: p.get('e') || '', o: p.get('o') || 'recent', g: p.get('g') || 'partie', s: p.get('s') || 'tous', p: p.get('p') || 'toutes' }
}
export const ecrireUrl = (etat) => {
  const p = new URLSearchParams()
  if (etat.v !== 'faits') p.set('v', etat.v)
  if (etat.c !== 'toutes') p.set('c', etat.c)
  if (etat.a !== 'toutes') p.set('a', etat.a)
  if (etat.t !== 'toutes') p.set('t', etat.t)
  if (etat.s && etat.s !== 'tous') p.set('s', etat.s)
  if (etat.p && etat.p !== 'toutes') p.set('p', etat.p)
  if (etat.q) p.set('q', etat.q)
  if (etat.o !== 'recent') p.set('o', etat.o)
  if (etat.g && etat.g !== 'partie') p.set('g', etat.g)
  const s = p.toString()
  window.history.replaceState(null, '', window.location.pathname + (s ? `?${s}` : ''))
}
