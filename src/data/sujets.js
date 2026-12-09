// Sujets transversaux. Une entrée reçoit un sujet si l'un des mots (début de mot, sans accents ni casse)
// apparaît dans son titre, son résumé ou le titre de ses sources. Taper un de ces mots dans la recherche
// (ou un synonyme listé ici) fait apparaître toutes les entrées du sujet.
export const SUJETS = [
  { id: 'palestine', syn: 'palestine palestinien palestiniens gaza israël israélien hamas conflit israélo-palestinien', label: 'Palestine / Israël / Gaza', icone: '🕊️',
    mots: ['palestin', 'gaza', 'israel', 'hamas', 'intifada', 'mamdani', 'netanyahou', 'cisjordanie', 'unrwa', 'meurice', '7 octobre', 'proche-orient', 'moyen-orient', 'juif', 'antisemit', 'sionis'] },
  { id: 'immigration', syn: 'immigration islam musulman racisme discrimination', label: 'Immigration / racisme / antisémitisme', icone: '🌍',
    mots: ['immigr', 'islam', 'musulman', 'racis', 'racial', 'discrimin', 'algerien', 'albani', 'crepol', 'voile', 'etranger', 'noirs', 'communautar', 'haine', 'ined'] },
  { id: 'gauche', syn: 'gauche lfi insoumis', label: 'Gauche / LFI', icone: '🌹',
    mots: ['lfi', 'insoumis', 'melenchon', 'bompard', 'rima hassan', 'bagayoko', 'arnault', 'jeune garde', 'obono', 'faucillon', 'gauche', 'tondelier', 'ps '] },
  { id: 'droite-ed', syn: 'droite extrême droite rn', label: 'Droite / extrême droite', icone: '🏛️',
    mots: ['rn', 'rassemblement national', 'le pen', 'zemmour', 'bardella', 'reconquete', 'extreme droite', 'villiers', 'ciotti', 'retailleau', 'dati'] },
  { id: 'climat', syn: 'climat environnement écologie', label: 'Climat / environnement', icone: '🌡️',
    mots: ['climat', 'canicule', 'ecolog', 'environnement', 'rechauffement', 'onfray', 'duplomb', 'renouvelable'] },
  { id: 'pluralisme', syn: 'pluralisme temps de parole', label: 'Pluralisme / temps de parole', icone: '⚖️',
    mots: ['pluralis', 'temps de parole', 'invites', 'bandeau', 'univoque', 'contradiction', 'contredit', 'courants de pensee'] },
  { id: 'elections', syn: 'élections municipales présidentielle', label: 'Élections', icone: '🗳️',
    mots: ['municipale', 'presidentielle', 'campagne', 'election', 'scrutin', 'candidat'] },
  { id: 'securite', syn: 'sécurité insécurité violences manifestations', label: 'Sécurité / violences / manifestations', icone: '🚨',
    mots: ['insecurite', 'securite', 'violence', 'manifest', 'casseur', 'police', 'crepol', 'deranque', 'numbeo', 'criminal', 'delinquan'] },
  { id: 'justice', syn: 'justice diffamation condamnation plainte', label: 'Justice / diffamation', icone: '🏛️',
    mots: ['diffamation', 'injure', 'condamn', 'plainte', 'cassation', 'tribunal', 'conseil d’etat', 'conseil d\'etat', 'jugement', 'amende'] },
  { id: 'pouvoir', syn: 'pouvoir politique audiovisuel public nomination', label: 'Pouvoir politique & audiovisuel public', icone: '🏢',
    mots: ['sarkozy', 'sarko', 'hollande', 'macron', 'nomination', 'audiovisuel public', 'independance de l', 'decret', 'service public'] },
  { id: 'international', syn: 'guerre international', label: 'Guerres / international', icone: '🌐',
    mots: ['iran', 'ukraine', 'venezuela', 'russie', 'guerre', 'albanie', 'etats-unis', 'trump'] },
  { id: 'social', syn: 'retraites réforme des retraites grève syndicats mobilisation sociale', label: 'Social / retraites / grèves', icone: '✊',
    mots: ['retraite', 'greve', 'gréviste', 'syndica', 'intersyndicale', 'mobilisation sociale', 'reforme des retraites', 'sainte-soline', 'gilets jaunes', 'bassines'] },
  { id: 'presse-libre', syn: 'liberté de la presse pressions sur les journalistes licenciement éviction suspension grève humoriste chroniqueur', label: 'Pressions sur les journalistes', icone: '🛡️',
    mots: ['licencie', 'suspendu', 'mis en retrait', 'ecarte', 'eviction', 'greve de la redaction'] },
  { id: 'societe', syn: 'société santé éducation école enseignants lycée covid', label: 'Société / santé / éducation', icone: '🏫',
    mots: ['covid', 'vaccin', 'sante', 'avortement', 'ecole', 'lycee', 'lyceen', 'enseignant', 'professeur', 'proviseur', 'education', 'seconde guerre'] },
]

const n = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/’/g, "'").toLowerCase()
const reg = (mot) => new RegExp('(^|[^a-z0-9])' + n(mot).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const PRET = SUJETS.map(s => ({ ...s, res: s.mots.map(reg) }))

// Sujets d'un texte
export const sujetsDe = (texte) => {
  const t = n(texte)
  return PRET.filter(s => s.res.some(r => r.test(t))).map(({ id, label, icone }) => ({ id, label, icone }))
}

// Sujets choisis à la main (ids) : objets {id, label, icone}
export const sujetsParIds = (ids = []) => ids.map(id => SUJETS.find(s => s.id === id)).filter(Boolean).map(({ id, label, icone }) => ({ id, label, icone }))

// Même principe que indexer, mais avec les sujets choisis à la main au lieu de ceux détectés par mots
export const indexerIds = (texte, ids = []) => {
  const extra = ids.map(id => SUJETS.find(s => s.id === id)).filter(Boolean).map(s => `${s.label} ${s.syn || ''}`)
  return `${texte} ${extra.join(' ')}`
}

// Texte « indexé » : le texte + libellé et synonymes de ses sujets (pour que « palestine » trouve « Gaza »).
// Les noms propres (Sarkozy, Mélenchon…) ne sont pas des synonymes : ils ne trouvent que les entrées qui les citent.
export const indexer = (texte) => {
  const t = n(texte)
  const extra = PRET.filter(s => s.res.some(r => r.test(t))).map(s => `${s.label} ${s.syn || ''}`)
  return `${texte} ${extra.join(' ')}`
}
