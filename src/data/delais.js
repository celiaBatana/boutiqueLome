// Délais de traitement des dossiers CNews par le régulateur (CSA puis Arcom).
// Les durées sont des ordres de grandeur calculés à partir des dates publiées (mois arrondis).
export const ETAPES = [
  { date: 'Novembre 2021', texte: 'RSF demande formellement au CSA (devenu Arcom en janvier 2022) de mettre CNews en demeure de respecter ses obligations. RSF décrit ensuite un régulateur « inactif et silencieux ».', source: 0 },
  { date: 'Avril 2022', texte: 'Face au refus de l’Arcom d’examiner sa demande, RSF saisit le Conseil d’État.', source: 1 },
  { date: '13 février 2024', texte: 'Le Conseil d’État juge que l’Arcom ne peut pas se limiter au décompte des temps de parole et doit réexaminer la demande de RSF sous 6 mois.', source: 2 },
  { date: '17 juillet 2024', texte: 'Décision de l’Arcom, dans le délai de 6 mois imparti : elle invite CNews à respecter ses obligations de pluralisme et rejette la demande de mise en garde sur l’indépendance de l’information.', source: 3 },
  { date: 'Octobre 2025', texte: 'RSF saisit l’Arcom sur le traitement de l’affaire Crépol. Réponse : une mise en demeure, que RSF juge insuffisante (15 émissions retenues par l’Arcom, 27 relevées par RSF).', source: 4 },
  { date: '15 janvier 2026', texte: 'Nouvelle saisine de RSF sur le pluralisme, appuyée sur une enquête de plus de 100 pages.', source: 5 },
  { date: '12 juin 2026', texte: 'L’Arcom met CNews en demeure pour défaut de pluralisme : « déséquilibre manifeste et durable ». RSF y voit une première.', source: 5 },
  { date: '22 février 2026 →', texte: 'Cas distinct : la ville de Lyon saisit l’Arcom après des propos tenus sur CNews. Aucune décision connue à ce jour ; l’absence de décision ne dit rien du bien-fondé de la saisine.', source: 6 },
]

export const CHART = {
  titre: 'Durées entre une demande et la réponse (en mois, arrondis)',
  unite: 'mois',
  max: 60,
  series: [
    { label: 'Demande RSF nov. 2021 → décision du Conseil d’État (fév. 2024)', valeur: 27, f: 'neutre' },
    { label: 'Décision du Conseil d’État → décision Arcom (juil. 2024)', valeur: 5, f: 'centre' },
    { label: 'Saisine du 15 janv. 2026 → mise en demeure (12 juin 2026)', valeur: 5, f: 'centre' },
    { label: 'Première demande nov. 2021 → mise en demeure pluralisme (juin 2026)', valeur: 55, f: 'droite' },
  ],
}

export const SOURCES = [
  { titre: 'RSF, saisine de 2022 : l’Arcom « inactive et silencieuse »', url: 'https://rsf.org/ar/node/79123' },
  { titre: 'RSF, chronologie de la mobilisation', url: 'https://rsf.org/fr/chronologie-de-la-mobilisation-de-rsf-pour-la-protection-du-pluralisme-et-de-l-indépendance-en' },
  { titre: 'Conseil d’État, 13 février 2024 (RSF)', url: 'https://conseil-etat.fr/site/actualites/pluralisme-et-independance-de-l-information-l-arcom-devra-se-prononcer-a-nouveau-sur-le-respect-par-cnews-de-ses-obligations' },
  { titre: 'IRIS Merlin 2024-8 (Légipresse)', url: 'https://merlin.obs.coe.int/download/10144/pdf' },
  { titre: 'RSF, affaire Crépol', url: 'https://rsf.org/fr/campagne-de-d%C3%A9nigrement-contre-des-journalistes-l-arcom-%C3%A9pingle-cnews-mais-ne-prend-pas-acte-de-0' },
  { titre: 'Arcom, décision du 12 juin 2026', url: 'https://www.arcom.fr/en/find-out-more/legal-area/decisions/decision-12-june-2026-issuing-formal-notice-company-operating-information-service' },
  { titre: 'Puremédias (Ozap), saisine de Lyon', url: 'https://www.ozap.com/actu/cette-fake-news-na-pas-ete-corrigee-a-lantenne-larcom-saisie-par-la-mairie-de-lyon-apres-des-propos-tenus-sur-cnews/653854' },
]

// Lenteur de la procédure et récidive : ce que disent les acteurs, avec leur qualité.
// « selon » = point de vue d'une personne ou d'une association, pas un constat de l'Arcom.
const CONSTATS_BASE = [
  {
    date: '7 mars 2024', qui: 'Olivier Schrameck, ancien président du CSA (2013-2019)', type: 'selon',
    texte: 'Auditionné par la commission d’enquête de l’Assemblée sur la TNT, il juge que la stratégie de sanctions graduées « n’est pas efficace » et la procédure « extrêmement lourde ». Il regrette que la mise en demeure soit « limitée à 5 années » et rappelle qu’en cas de récidive, elle ne permet une sanction que si le manquement est « exactement de même nature ». Selon lui, des juristes habiles trouvent des moyens de s’y soustraire.',
    sources: [1],
  },
  {
    date: '7 mai 2024', qui: 'Rapport de la commission d’enquête de l’Assemblée sur la TNT (rapporteur Aurélien Saintoul, LFI)', type: 'selon',
    texte: 'Une personne auditionnée, Agnès Granchet, estime que l’Arcom fait « un usage assez modéré de son pouvoir de sanction » : la loi prévoit une mise en demeure avant toute sanction, mais le régulateur a ajouté des étapes (lettre simple, lettre ferme, mise en garde) et « la mise en demeure n’a aucune plus-value, si ce n’est de retarder la sanction ». Le rapport propose notamment de supprimer la caducité des mises en demeure après cinq ans (n° 34), de supprimer les lettres intermédiaires (n° 35), de permettre des amendes jusqu’à 10 % du chiffre d’affaires en cas de manquements répétés (n° 36) et le retrait de l’autorisation en cas de réitération (n° 38). Ce sont des propositions, pas des textes adoptés.',
    sources: [2],
  },
  {
    date: '15 novembre 2022', qui: 'Commission d’enquête du Sénat et président de l’Arcom, d’après Public Sénat', type: 'selon',
    texte: 'La proposition n° 18 de la commission d’enquête du Sénat invite l’Arcom à « traiter plus rapidement la procédure de mise en demeure et de sanction », dans le respect du procès équitable. Son rapporteur David Assouline dit avoir « l’impression d’une impuissance totale » face aux mises en demeure répétées visant les mêmes émissions. Le président de l’Arcom, Roch-Olivier Maistre, répond que le régulateur « n’intervient toujours qu’a posteriori », après signalement.',
    sources: [3],
  },
  {
    date: 'Février 2025', qui: 'Public Sénat, sur la fin de C8', type: 'selon',
    texte: 'À propos de C8, l’article cite 36 mises en garde et sanctions selon CheckNews (Libération) et plus de 7,6 millions d’euros d’amendes selon HuffPost, surtout pour « Touche pas à mon poste ». Il cite aussi la juriste Camille Broyelle : CNews a fait l’objet en 2024 d’un nombre équivalent de rappels à l’ordre, mises en demeure et sanctions. Ces chiffres sont rapportés par des tiers et ne sont pas ceux de l’Arcom.',
    sources: [4],
  },
  {
    date: '10 juillet 2024', qui: 'Conseil d’État, conclusions du rapporteur public (affaire C8)', type: 'droit',
    texte: 'Règle sur la durée des mises en demeure : elles deviennent caduques au bout de cinq ans, sauf si une sanction pour des faits de même nature est intervenue entre-temps ; cette sanction rouvre alors un délai de cinq ans. Une chaîne qui ne récidive pas pendant cinq ans repart donc de zéro.',
    sources: [5],
  },
  {
    date: '2024 – 2026', qui: 'Contrepoint : ce que les juridictions ont confirmé', type: 'droit',
    texte: 'Le Conseil d’État a confirmé en 2025 une amende de 50 000 € contre CNews pour une enquête d’opinion présentée comme fiable, et la Cour européenne des droits de l’homme a jugé le 17 juin 2026 qu’une mise en demeure de CNews ne violait pas la liberté d’expression. Les contraintes de la procédure viennent aussi de ce cadre constitutionnel et du droit à un procès équitable, que rappelle M. Schrameck lui-même.',
    sources: [6, 7],
  },
]

const SOURCES2_BASE = [
  { titre: 'LCP, audition d’Olivier Schrameck, 7 mars 2024', url: 'https://lcp.fr/index%2Ephp/actualites/television-les-sanctions-graduees-contre-les-chaines-ne-sont-pas-efficaces-selon-l' },
  { titre: 'Assemblée nationale, rapport de la commission d’enquête sur la TNT (n° 2610, 7 mai 2024)', url: 'https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L16B2610.html' },
  { titre: 'Public Sénat, « Affaire Hanouna-Boyard : quels sont les pouvoirs de l’Arcom ? »', url: 'https://www.publicsenat.fr/actualites/politique/affaire-hanouna-boyard-quels-sont-les-pouvoirs-de-l-arcom-227255' },
  { titre: 'Public Sénat, « Fin de C8 : pourquoi la décision de l’Arcom n’est pas de la censure »', url: 'https://www.publicsenat.fr/actualites/societe/fin-de-c8-pourquoi-la-decision-de-larcom-nest-pas-de-la-censure' },
  { titre: 'Conseil d’État, conclusions du 10 juillet 2024 (C8, n° 472882)', url: 'https://conseil-etat.fr/fr/arianeweb/CRP/conclusion/2024-07-10/472882' },
  { titre: 'IRIS Merlin 2025-9, le Conseil d’État confirme l’amende de 50 000 € contre CNews', url: 'https://merlin.obs.coe.int/download/10400/pdf' },
  { titre: 'Vie-publique.fr, mise en demeure de CNews et décision de la CEDH du 17 juin 2026', url: 'https://www.vie-publique.fr/en-bref/303714-larcom-adresse-une-mise-en-demeure-la-chaine-cnews' },
]

// Délais mesurés : date de la séquence (ou des faits) → date de la décision de l'Arcom (ou du CSA).
// Dates de décision = dates des décisions quand elles sont connues, sinon date d'annonce. Mois = jours / 30,44.
// `entree` renvoie à l'entrée de la page Faits (ses sources sont reprises) ; `src` ajoute une source.
export const CAS = [
  { id: 'c8-boyard', chaine: 'c8', mesure: 'Sanction de 3,5 M€', faits: '2022-11-10', decision: '2023-02-09',
    src: { titre: 'Conseil d’État, 10 juillet 2024 (C8, décision n° 2023-63 du 9 février 2023)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-07-10/472887' },
    src2: { titre: 'Public Sénat, 15 novembre 2022 (faits « jeudi soir »)', url: 'https://www.publicsenat.fr/actualites/politique/affaire-hanouna-boyard-quels-sont-les-pouvoirs-de-l-arcom-227255' } },
  { id: 'cnews-2020', chaine: 'cnews', mesure: 'Sanction de 200 000 € (CSA)', faits: '2020-09-29', decision: '2021-03-17', entree: 'cnews-2021-03-17' },
  { id: 'cnews-2022-mad', chaine: 'cnews', mesure: 'Mise en demeure', faits: '2022-02-01', decision: '2022-05-10', entree: 'cnews-2022-05-10' },
  { id: 'cnews-2022-num', chaine: 'cnews', mesure: 'Sanction de 50 000 €', faits: '2022-09-26', decision: '2024-01-17',
    src: { titre: 'Conseil d’État, 21 juillet 2025 (décision Arcom 2024-43 du 17 janvier 2024)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-07-21/492834' } },
  { id: 'cnews-2023-clim', chaine: 'cnews', mesure: 'Sanction de 20 000 €', faits: '2023-08-08', decision: '2024-07-03', entree: 'cnews-2024-07-03' },
  { id: 'cnews-2023-mor', chaine: 'cnews', mesure: 'Sanction de 50 000 € (Morandini Live)', faits: '2023-09-28', decision: '2024-11-13', entree: 'cnews-2024-11-13' },
  { id: 'cnews-2024-avort', chaine: 'cnews', mesure: 'Sanction de 100 000 € (En quête d’esprit)', faits: '2024-02-25', decision: '2024-11-13', entree: 'cnews-2024-11-13' },
  { id: 'cnews-2025-0812', chaine: 'cnews', mesure: 'Sanction de 75 000 €', faits: '2025-08-12', decision: '2026-02-05', entree: 'cnews-2026-02-11' },
  { id: 'cnews-2025-0808', chaine: 'cnews', mesure: 'Sanction de 25 000 €', faits: '2025-08-08', decision: '2026-02-05', entree: 'cnews-2026-02-11' },
  { id: 'bfm-2023', chaine: 'bfmtv', mesure: 'Mise en demeure', faits: '2023-11-26', decision: '2024-04-03', entree: 'bfmtv-2024-04-03' },
  { id: 'lci-2021', chaine: 'lci', mesure: 'Mise en garde', faits: '2021-12-03', decision: '2022-03-09', entree: 'lci-2022-03-09' },
  { id: 'lci-2022', chaine: 'lci', mesure: 'Mise en demeure', faits: '2022-09-12', decision: '2023-03-08', entree: 'lci-2023-03-08' },
  { id: 'f2-2025', chaine: 'france2', mesure: 'Mise en garde', faits: '2025-06-19', decision: '2025-11-27', entree: 'france2-2025-11-27' },
  { id: 'ftv-2025', chaine: 'franceinfo', mesure: 'Mise en demeure (France Télévisions)', faits: '2025-11-09', decision: '2026-04-08', entree: 'franceinfo-2026-04-08' },
]

// Délai entre la décision de l'Arcom et le jugement du Conseil d'État sur le recours de la chaîne.
export const RECOURS = [
  { label: 'C8, sanction de 3,5 M€ : 9 févr. 2023 → 10 juil. 2024', debut: '2023-02-09', fin: '2024-07-10', chaine: 'c8' },
  { label: 'CNews, sanction de 50 000 € : 17 janv. 2024 → 21 juil. 2025', debut: '2024-01-17', fin: '2025-07-21', chaine: 'cnews' },
  { label: 'CNews, sanction de 50 000 € : 2 mai 2024 → 6 nov. 2025', debut: '2024-05-02', fin: '2025-11-06', chaine: 'cnews' },
  { label: 'CNews, sanction de 20 000 € : 3 juil. 2024 → 6 nov. 2025', debut: '2024-07-03', fin: '2025-11-06', chaine: 'cnews' },
]
export const SRC_RECOURS = [
  { titre: 'Conseil d’État, C8, 10 juillet 2024 (n° 472887)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-07-10/472887' },
  { titre: 'Conseil d’État, CNews, 21 juillet 2025 (n° 492834)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-07-21/492834' },
  { titre: 'Conseil d’État, CNews, 6 novembre 2025 (n° 495634)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-11-06/495634' },
  { titre: 'Conseil d’État, CNews, 6 novembre 2025 (n° 497471)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-11-06/497471' },
]

const CONSTATS_NEW = [
  {
    date: '11 décembre 2025', qui: 'Audition de Roch-Olivier Maistre, ancien président de l’Arcom, par la commission d’enquête de l’Assemblée sur l’audiovisuel public', type: 'audition',
    texte: 'Le président de la commission cite le président actuel de l’Arcom, Martin Ajdari : « l’Arcom ne se prononce que sur saisine », une « pratique constante, antérieure à ma prise de fonctions ». M. Maistre répond que, juridiquement, rien n’empêche l’Arcom de s’autosaisir, et que les cas d’autosaisine correspondaient toujours à ceux qui motivaient aussi des saisines. Il explique que la récidive conduit à « augmenter le barème de la sanction ». Le président de la commission rappelle 52 sanctions contre des chaînes privées entre décembre 2012 et novembre 2024, dont 16 en 2024.',
    sources: [8],
  },
  {
    date: 'Mars 2026', qui: 'Reporters sans frontières (partie prenante), après la décision de l’Arcom sur l’affaire de Crépol', type: 'selon',
    texte: 'RSF estime que la dissuasion « fondée sur des mesures d’avertissement a déjà été largement épuisée ». Elle affirme que CNews a répété des pratiques comparables après mars 2025, contre Patrick Cohen et Thomas Legrand en septembre 2025, puis contre RSF elle-même en décembre 2025. Ce sont des affirmations de RSF, pas des constats de l’Arcom.',
    sources: [9],
  },
]
export const CONSTATS = [...CONSTATS_BASE.slice(0, -1), ...CONSTATS_NEW, CONSTATS_BASE[CONSTATS_BASE.length - 1]]
export const SOURCES2 = [...SOURCES2_BASE,
  { titre: 'Assemblée nationale, commission d’enquête sur l’audiovisuel public, audition du 11 décembre 2025', url: 'https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/ceaudio/l17ceaudio2526009_compte-rendu.pdf' },
  { titre: 'RSF, affaire de Crépol : l’Arcom épingle CNews', url: 'https://rsf.org/fr/campagne-de-d%C3%A9nigrement-contre-des-journalistes-l-arcom-%C3%A9pingle-cnews-mais-ne-prend-pas-acte-de-0' },
]

// Montants : le Conseil d'État rapporte qu'une amende de 50 000 € représente environ 0,11 % du chiffre d'affaires HT de CNews ;
// le plafond est de 5 % du chiffre d'affaires HT en cas de nouvelle violation de la même obligation.
export const AMENDES = {
  base: 50000, partCE: 0.0011, plafondRecidive: 0.05, max: 200000, cumul: 630000,
  sources: [
    { titre: 'Conseil d’État, 21 juillet 2025 (n° 492834) : 50 000 € ≈ 0,11 % du chiffre d’affaires, plafond de 5 % en cas de nouvelle violation', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-07-21/492834' },
    { titre: 'IRIS Merlin 2025-9 : le Conseil d’État juge l’amende non excessive', url: 'https://merlin.obs.coe.int/download/10400/pdf' },
    { titre: 'Ozap, 11 février 2026 : amendes de CNews, « 630 000 euros au total »', url: 'https://www.ozap.com/actu/des-propos-de-nature-a-inciter-a-la-haine-larcom-condamne-cnews-a-une-amende-de-100000-euros-apres-deux-emissions-de-lheure-des-pros-2/653646' },
    { titre: 'Fondation Jean-Jaurès : pertes de CNews de l’ordre du quart de son chiffre d’affaires au lancement (ordre de grandeur)', url: 'https://www.jean-jaures.org/publication/industrie-des-medias-lurgence-economique-la-grande-absente-du-debat-public/' },
  ],
}
