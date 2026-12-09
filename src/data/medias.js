// Chaînes de télévision françaises proposées dans la page publique /fakenewsMedias
export const CHAINES = [
  { id: 'cnews',   nom: 'CNews',    couleur: '#e4002b' },
  { id: 'bfmtv',   nom: 'BFMTV',    couleur: '#0a5cff' },
  { id: 'tf1',     nom: 'TF1',      couleur: '#1b63d6' },
  { id: 'lci',     nom: 'LCI',      couleur: '#0f8a8a' },
  { id: 'france2', nom: 'France 2', couleur: '#e8590c' },
  { id: 'france3', nom: 'France 3', couleur: '#7a3cc8' },
  { id: 'franceinfo', nom: 'franceinfo', couleur: '#2f6bff' },
  { id: 'm6',      nom: 'M6',       couleur: '#f0a500' },
  { id: 'canalplus', nom: 'Canal+', couleur: '#222222' },
  { id: 'arte',    nom: 'Arte',     couleur: '#ff6a2b' },
]

export const ANNEES = [2020, 2021, 2022, 2023, 2024, 2025, 2026]

// Types d'entrées
export const CATEGORIES = {
  'fausse-info':  { label: 'Information fausse ou trompeuse', icone: '⚠️' },
  'sanction':     { label: 'Sanction du régulateur',          icone: '⚖️' },
  'condamnation': { label: 'Décision de justice',             icone: '🏛️' },
  'polemique':    { label: 'Polémique documentée',            icone: '🔥' },
  'rectificatif': { label: 'Rectificatif / excuses',          icone: '✏️' },
}

// Une entrée :
// { id, chaine, date: 'AAAA-MM-JJ', categorie, titre, resume,
//   sources: [{ titre, url }] }
// Chaque entrée DOIT avoir au moins une source publique vérifiable
// (décision Arcom, jugement, article de presse, vérification d'un média de fact-checking…).
export const ENTREES = []
