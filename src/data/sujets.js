// Sujets transversaux. Une entrée reçoit un sujet si l'un des mots (début de mot, sans accents ni casse)
// apparaît dans son titre, son résumé ou le titre de ses sources. Taper un de ces mots dans la recherche
// (ou un synonyme listé ici) fait apparaître toutes les entrées du sujet.
export const SUJETS = [
  { id: 'palestine', label: 'Palestine / Israël / Gaza', icone: '🕊️',
    mots: ['palestin', 'gaza', 'israel', 'hamas', 'intifada', 'mamdani', 'netanyahou', 'cisjordanie', 'unrwa', 'meurice', '7 octobre', 'proche-orient', 'moyen-orient', 'juif', 'antisemit', 'sionis'] },
  { id: 'immigration', label: 'Immigration / islam / racisme', icone: '🌍',
    mots: ['immigr', 'islam', 'musulman', 'racis', 'racial', 'discrimin', 'algerien', 'albani', 'crepol', 'voile', 'etranger', 'noirs', 'communautar', 'haine', 'ined'] },
  { id: 'gauche', label: 'Gauche / LFI', icone: '🌹',
    mots: ['lfi', 'insoumis', 'melenchon', 'bompard', 'rima hassan', 'bagayoko', 'arnault', 'jeune garde', 'obono', 'faucillon', 'gauche', 'tondelier', 'ps '] },
  { id: 'droite-ed', label: 'Droite / extrême droite', icone: '🏛️',
    mots: ['rn', 'rassemblement national', 'le pen', 'zemmour', 'bardella', 'reconquete', 'extreme droite', 'villiers', 'ciotti', 'retailleau', 'dati'] },
  { id: 'climat', label: 'Climat / environnement', icone: '🌡️',
    mots: ['climat', 'canicule', 'ecolog', 'environnement', 'rechauffement', 'onfray', 'duplomb', 'renouvelable'] },
  { id: 'pluralisme', label: 'Pluralisme / temps de parole', icone: '⚖️',
    mots: ['pluralis', 'temps de parole', 'invites', 'bandeau', 'univoque', 'contradiction', 'contredit', 'courants de pensee'] },
  { id: 'elections', label: 'Élections', icone: '🗳️',
    mots: ['municipale', 'presidentielle', 'campagne', 'election', 'scrutin', 'candidat'] },
  { id: 'securite', label: 'Sécurité / violences / manifestations', icone: '🚨',
    mots: ['insecurite', 'securite', 'violence', 'manifest', 'casseur', 'police', 'crepol', 'deranque', 'numbeo', 'criminal', 'delinquan', 'retraites'] },
  { id: 'justice', label: 'Justice / diffamation', icone: '🏛️',
    mots: ['diffamation', 'injure', 'condamn', 'plainte', 'cassation', 'tribunal', 'conseil d’etat', 'conseil d\'etat', 'jugement', 'amende'] },
  { id: 'international', label: 'Guerres / international', icone: '🌐',
    mots: ['iran', 'ukraine', 'venezuela', 'russie', 'guerre', 'albanie', 'etats-unis', 'trump'] },
  { id: 'rectificatif', label: 'Erreurs & excuses', icone: '✏️',
    mots: ['excuse', 'erratum', 'rectif', 'erreur', 'mea culpa', 'dementi', 'fausse information', 'fake'] },
]

const n = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/’/g, "'").toLowerCase()
const reg = (mot) => new RegExp('(^|[^a-z0-9])' + n(mot).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const PRET = SUJETS.map(s => ({ ...s, res: s.mots.map(reg) }))

// Sujets d'un texte
export const sujetsDe = (texte) => {
  const t = n(texte)
  return PRET.filter(s => s.res.some(r => r.test(t))).map(({ id, label, icone }) => ({ id, label, icone }))
}

// Texte « indexé » : le texte + libellés et synonymes de ses sujets (pour que « palestine » trouve « Gaza »)
export const indexer = (texte) => {
  const t = n(texte)
  const extra = PRET.filter(s => s.res.some(r => r.test(t))).map(s => `${s.label} ${s.mots.join(' ')}`)
  return `${texte} ${extra.join(' ')}`
}
