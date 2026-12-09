// Indicateurs « pluralisme & traitement ». Chaque carte indique son niveau de preuve,
// sa période, son périmètre, sa méthode, ses limites et, quand on l'a, la position de la chaîne.
// niveau : 'officiel' (décision d'une autorité) | 'etude' (étude chiffrée, méthode publique) | 'analyse' (analyse critique d'une association / d'un média)

export const NIVEAUX = {
  officiel: { label: 'Décision officielle', icone: '⚖️', aide: 'Constat d’une autorité (Arcom, Conseil d’État).' },
  etude:    { label: 'Étude chiffrée',      icone: '📊', aide: 'Mesure avec méthode publiée (ex. RSF).' },
  analyse:  { label: 'Analyse critique',    icone: '🔎', aide: 'Point de vue d’une association ou d’un média : à lire comme tel.' },
}

export const FAMILLES = {
  gauche:  { label: 'Gauche',          couleur: '#e03a3a' },
  centre:  { label: 'Ensemble',        couleur: '#f59e0b' },
  droite:  { label: 'Droite',          couleur: '#2563eb' },
  ed:      { label: 'Extrême droite',  couleur: '#1e293b' },
  rn:      { label: 'Rassemblement national', couleur: '#1e293b' },
  neutre:  { label: '',                couleur: '#6b7280' },
}

export const INDICATEURS = [
  {
    id: 'rsf-jour-cnews', niveau: 'etude', chaine: 'CNews',
    titre: 'CNews : qui apparaît en journée ?',
    constat: 'En journée (forte audience), l’extrême droite représente 40,6 % des bandeaux de personnalités politiques, la droite 28,2 %, Ensemble 15,7 % et la gauche 15,4 %.',
    periode: 'Mars 2025', perimetre: 'Bandeaux « personnalité politique » de CNews, hors nuit',
    methode: 'Même étude RSF (voir ci-dessus).',
    charts: [ { titre: 'Répartition des bandeaux de personnalités politiques en journée', unite: '%', max: 50, series: [
      { label: 'Extrême droite', valeur: 40.57, f: 'ed' }, { label: 'Droite', valeur: 28.24, f: 'droite' },
      { label: 'Ensemble', valeur: 15.67, f: 'centre' }, { label: 'Gauche', valeur: 15.37, f: 'gauche' } ] } ],
    limites: 'Le classement des personnalités par famille est celui de RSF. Les mêmes mesures pour BFMTV, franceinfo et LCI ne sont pas détaillées dans les sources consultées : la comparaison entre chaînes n’est donc pas encore possible sur cet indicateur.',
    position: 'RSF conclut que, s’il existe « ici et là quelques déséquilibres », seule CNews s’éloigne de manière flagrante et systématique du cadre fixé par l’Arcom depuis juillet 2024.',
    sources: [
      { titre: 'Public Sénat', url: 'https://www.publicsenat.fr/actualites/societe/pluralisme-de-linformation-reporters-sans-frontieres-pointe-du-doigt-cnews-pour-manquement-au-pluralisme' },
      { titre: 'RSF – « Le grand contournement »', url: 'https://rsf.org/fr/pluralisme-en-france-sur-cnews-le-grand-contournement' } ],
  },
  {
    id: 'rsf-nuit-cnews', niveau: 'etude', chaine: 'CNews',
    titre: 'CNews : où se situe l’antenne de chaque famille politique ? (la nuit)',
    constat: 'Part du temps d’antenne de chaque famille politique diffusée entre minuit et 7 h : 60 % pour la gauche, moins de 5 % pour la droite et moins de 2 % pour l’extrême droite.',
    periode: 'Mars 2025', perimetre: 'Bandeaux « personnalité politique » de CNews',
    methode: 'RSF : une capture d’écran toutes les 10 secondes sur BFMTV, CNews, franceinfo et LCI (plus d’un million de captures, près de 700 000 bandeaux analysés), lecture automatique puis vérifications manuelles.',
    charts: [ { titre: 'Part de l’antenne de chaque famille diffusée la nuit (0 h – 7 h)', unite: '%', max: 100, series: [
      { label: 'Gauche', valeur: 60.13, f: 'gauche' }, { label: 'Droite', valeur: 4.87, f: 'droite' }, { label: 'Extrême droite', valeur: 1.62, f: 'ed' } ] } ],
    limites: 'Les bandeaux ne donnent pas le temps de parole à la seconde près. Une seule période (mars 2025). Les chiffres de la nuit pour « Ensemble » ne figurent pas dans les sources consultées.',
    position: 'La chaîne affiche en bandeau : « Conformément à la loi, CNews respecte le pluralisme et le temps de parole » (cité par RSF). Selon RSF, ces « rattrapages nocturnes » donnent artificiellement du temps de parole aux forces privées d’antenne en journée.',
    sources: [
      { titre: 'RSF – « Le grand contournement »', url: 'https://rsf.org/fr/pluralisme-en-france-sur-cnews-le-grand-contournement' },
      { titre: 'RSF – données et méthodologie', url: 'https://rsf.org/fr/enqu%C3%AAte-rsf-pluralisme-en-france-sur-cnews-le-grand-contournement-donn%C3%A9es-et-m%C3%A9thodologie' },
      { titre: 'Public Sénat', url: 'https://www.publicsenat.fr/actualites/societe/pluralisme-de-linformation-reporters-sans-frontieres-pointe-du-doigt-cnews-pour-manquement-au-pluralisme' } ],
  },
  {
    id: 'arcom-cnews-2026', niveau: 'officiel', chaine: 'CNews',
    titre: 'CNews : la décision de l’Arcom sur le pluralisme des courants de pensée',
    constat: 'Après avoir visionné 168 heures de programmes, l’Arcom estime que trois quarts des séquences expriment « à quelques nuances près » le même point de vue, et met la chaîne en demeure (décision du 12 juin 2026).',
    periode: 'Mars 2025 (décision du 12 juin 2026)', perimetre: '168 heures des programmes les plus suivis de CNews',
    methode: 'Visionnage par l’Arcom, en appréciant l’expression des chroniqueurs, animateurs et invités et pas seulement le temps de parole des politiques (principe posé par le Conseil d’État, 13 février 2024).',
    charts: [ { titre: 'Séquences exprimant le même point de vue (à quelques nuances près)', unite: '%', max: 100, series: [
      { label: 'Même point de vue', valeur: 75, f: 'neutre' }, { label: 'Autres', valeur: 25, f: 'centre' } ] } ],
    limites: 'Mise en demeure : c’est l’étape qui précède une éventuelle sanction financière, pas une sanction. Le décompte porte sur un mois et sur la seule CNews.',
    position: 'Selon RSF, le groupe Canal+ a rejeté la décision et annoncé son intention de ne rien changer à ses pratiques.',
    sources: [
      { titre: 'Arcom – décision du 12 juin 2026', url: 'https://www.arcom.fr/en/find-out-more/legal-area/decisions/decision-12-june-2026-issuing-formal-notice-company-operating-information-service' },
      { titre: 'Vie-publique.fr', url: 'https://www.vie-publique.fr/en-bref/303714-larcom-adresse-une-mise-en-demeure-la-chaine-cnews' },
      { titre: 'RSF – analyse de la décision', url: 'https://rsf.org/fr/contr%C3%B4le-du-pluralisme-en-france-une-d%C3%A9cision-sans-pr%C3%A9c%C3%A9dent-de-l-arcom-%C3%A0-l-encontre-de-cnews' } ],
  },
  {
    id: 'rsf-journalistes-cnews', niveau: 'etude', chaine: 'CNews',
    titre: 'CNews : les journalistes invités',
    constat: 'Plus de 70 % des journalistes invités sur CNews en mars 2025 sont issus de médias classés à droite ou à l’extrême droite.',
    periode: 'Mars 2025', perimetre: 'Journalistes invités à l’antenne de CNews',
    methode: 'Étude RSF (bandeaux « personne »), avec classement des médias d’origine par RSF.',
    charts: [ { titre: 'Journalistes invités issus de médias classés à droite / extrême droite (minimum)', unite: '%', max: 100, series: [
      { label: 'Médias classés à droite / ED', valeur: 70, f: 'neutre' } ] } ],
    limites: 'Chiffre donné comme « plus de 70 % » : la barre indique le minimum. Le classement des médias est un choix de RSF. Pas de chiffre comparable publié ici pour les autres chaînes.',
    position: null,
    sources: [ { titre: 'RSF – saisine de l’Arcom', url: 'https://rsf.org/fr/d%C3%A9faut-de-pluralisme-sur-la-cha%C3%AEne-fran%C3%A7aise-cnews-rsf-saisit-l-arcom' } ],
  },
  {
    id: 'rsf-horaires-gauche-cnews', niveau: 'etude', chaine: 'CNews',
    titre: 'CNews : à quelle heure la gauche est-elle à l’antenne ?',
    constat: 'Selon RSF, en mars 2025, 40 % de l’exposition de la gauche est diffusée la nuit et 47 % aux heures creuses ; seulement 13 % aux heures de forte audience. Sur le premier trimestre 2025, 30 % de l’exposition de la gauche est reléguée la nuit, contre 6 % pour la droite et l’extrême droite.',
    periode: 'Mars 2025 et 1er trimestre 2025', perimetre: 'Exposition (bandeaux) des personnalités de gauche sur CNews',
    methode: 'Capture d’écran toutes les dix secondes sur BFMTV, CNews, franceinfo et LCI, soit environ 700 000 bandeaux analysés ; classement des personnalités en familles politiques par RSF.',
    charts: [ { titre: 'Répartition de l’exposition de la gauche sur CNews selon l’horaire (mars 2025)', unite: '%', max: 100, series: [
      { label: 'Nuit', valeur: 40, f: 'gauche' }, { label: 'Heures creuses de la journée', valeur: 47, f: 'gauche' }, { label: 'Heures de forte audience', valeur: 13, f: 'gauche' } ] } ],
    limites: 'Mesure sur des bandeaux (pas sur la durée de parole) et classement politique choisi par RSF. Sur 24 h, RSF indique elle-même que la gauche apparaît mieux représentée que l’extrême droite sur CNews : c’est la répartition horaire qui est en cause, pas le volume global. Étude d’une organisation qui a ensuite saisi l’Arcom.',
    position: 'CNews n’avait pas réagi à l’AFP lors de la publication de l’enquête (selon Puremédias).',
    sources: [ { titre: 'RSF – saisine de l’Arcom', url: 'https://rsf.org/s/95692' }, { titre: 'RSF – « Le grand contournement »', url: 'https://rsf.org/pt-br/node/95608' }, { titre: 'Puremédias (Ozap), 26/11/2025', url: 'https://www.ozap.com/actu/la-gauche-pendant-que-les-francais-dorment-lextreme-droite-aux-heures-de-forte-audience-rsf-accuse-cnews-de-tricher-sur-le-pluralisme-politique-et-va-saisir-larcom/652631' } ],
  },
  {
    id: 'rsf-comparatif-chaines', niveau: 'etude', chaine: 'BFMTV, LCI, franceinfo, CNews',
    titre: 'Les autres chaînes d’info font-elles pareil ? Le comparatif de RSF',
    constat: 'RSF écrit que BFMTV ne fait pas varier son offre politique selon l’heure, que les variations observées sur LCI n’aboutissent à aucune discrimination caractérisée, et que franceinfo bascule sur France 24 la nuit. Selon RSF, CNews est la seule des quatre chaînes à s’éloigner de ce schéma.',
    periode: 'Mars 2025', perimetre: 'Quatre chaînes d’information en continu',
    methode: 'Même outil de capture d’écran sur les quatre chaînes. Sur LCI, RSF relève aussi que les journalistes du Figaro occupent à eux seuls un tiers des occurrences de journalistes invités.',
    charts: [],
    limites: 'Constat qualitatif de RSF (pas de chiffre comparable repris ici pour BFMTV, LCI, franceinfo). Un seul mois étudié.',
    position: null,
    sources: [ { titre: 'RSF – « Le grand contournement »', url: 'https://rsf.org/ar/node/95608' }, { titre: 'RSF – analyse par famille de journalistes', url: 'https://rsf.org/fr/pluralisme-en-france-sur-cnews-le-grand-contournement' } ],
  },
  {
    id: 'arcom-contrepoint-2025', niveau: 'officiel', chaine: 'CNews',
    titre: 'Le contrepoint de l’Arcom : pas de « contournement » constaté sur le temps de parole en mars 2025',
    constat: 'Après l’enquête de RSF, l’Arcom a indiqué ne pas avoir constaté de « contournement des règles du pluralisme politique » sur le mois de mars 2025 ; RSF a maintenu ses conclusions. Par la suite, l’Arcom a pourtant mis CNews en demeure (12 juin 2026) sur un autre fondement : le pluralisme des courants de pensée et d’opinion, sur 168 heures de programmes de mars 2025. Depuis le 1er octobre 2025, l’Arcom ne comptabilise plus les temps de parole diffusés la nuit (minuit – 5 h 59).',
    periode: '2025 – 2026', perimetre: 'Pluralisme politique (temps de parole) et pluralisme des courants de pensée (décision de juin 2026)',
    methode: 'Décisions et déclarations de l’Arcom ; relevés des temps de parole transmis chaque mois par les éditeurs et contrôlés a posteriori.',
    charts: [],
    limites: 'Ces deux décisions n’ont pas le même fondement : l’une porte sur les temps de parole des personnalités politiques, l’autre sur la diversité des points de vue. RSF avertit contre une « fausse symétrie ». Le même mois de mars 2025 sert de base aux deux dossiers.',
    position: 'Canal+ a contesté la mise en demeure (tribune de Maxime Saada dans Le Figaro, 24 juin 2026).',
    sources: [ { titre: 'The Media Leader France', url: 'https://fr.themedialeader.com/?p=207305' }, { titre: 'vie-publique.fr – mise en demeure de CNews', url: 'https://www.vie-publique.fr/en-bref/303714-larcom-adresse-une-mise-en-demeure-la-chaine-cnews' }, { titre: 'RSF – règle de la nuit (1er octobre)', url: 'https://rsf.org/ar/node/96228' } ],
  },
  {
    id: 'arcom-radiofrance-2026', niveau: 'officiel', chaine: 'Radio France (France Inter, franceinfo)',
    titre: 'Même règle, autre camp : le service public mis en demeure pour sous-représentation du RN',
    constat: 'L’Arcom a constaté que près de 60 % du temps de parole du Rassemblement national sur France Inter, et plus de 70 % sur franceinfo, étaient diffusés entre minuit et 5 h 59. Première mise en demeure d’un service public de l’audiovisuel pour ce motif.',
    periode: '1er janvier – 31 mars 2026 (décision du 10 juin 2026)', perimetre: 'Temps de parole des personnalités politiques sur France Inter et franceinfo',
    methode: 'Relevés de temps de parole déclarés et contrôlés par l’Arcom.',
    charts: [ { titre: 'Part du temps de parole du RN diffusée entre minuit et 5 h 59', unite: '%', max: 100, series: [
      { label: 'France Inter (près de)', valeur: 60, f: 'rn' }, { label: 'franceinfo (plus de)', valeur: 70, f: 'rn' } ] } ],
    limites: 'Mise en demeure, pas sanction. Cet indicateur concerne la radio : ce n’est pas la même mesure que les bandeaux de télévision de l’étude RSF.',
    position: 'Radio France plaide une erreur technique : un changement de logiciel de comptage en janvier ne distinguait pas le jour et la nuit, « l’erreur est corrigée ». Franceinfo rappelle que Marine Le Pen et Jordan Bardella déclinent régulièrement ses invitations à l’interview politique du matin. Marine Le Pen estime que le « comportement » de Radio France « n’est plus supportable ».',
    sources: [
      { titre: 'Le Club des juristes', url: 'https://www.leclubdesjuristes.com/en-bref/arcom-mise-en-demeure-de-radio-france-pour-sous-representation-du-rn-16358/' },
      { titre: 'La Libre (AFP)', url: 'https://www.lalibre.be/international/europe/2026/06/11/larcom-met-en-demeure-radio-france-pour-sous-representation-du-rn-en-journee-2H3LHVU225HJ7C72HUJZPEWDQ4/' },
      { titre: 'CBNews', url: 'https://www.cbnews.fr/medias/radio-france-rappele-ordre-avoir-represente-rn-antenne' },
      { titre: 'Puremédias – réponse de franceinfo', url: 'https://www.ozap.com/actu/vous-avez-choisi-de-ne-pas-venir-radio-france-mise-en-demeure-par-larcom-le-chef-du-service-politique-de-franceinfo-repond-a-marine-le-pen/655540' } ],
  },
  {
    id: 'mots-complement-enquete', niveau: 'analyse', chaine: 'CNews, franceinfo, LCI, BFMTV',
    titre: 'Les mots les plus utilisés à l’antenne : « islam » et « immigration »',
    constat: 'Entre 2020 et 2024, le mot « islam » a été prononcé 30 993 fois sur CNews, contre 12 213 à 15 587 fois sur les trois autres chaînes d’information ; « immigration », 69 000 fois sur CNews contre 24 633 à 32 836 ailleurs.',
    periode: '2020 – 2024', perimetre: 'Quatre chaînes d’information en continu',
    methode: 'Décompte rapporté par « Complément d’enquête » (France 2, 27 novembre 2025) dans son numéro « La méthode CNews ». La méthode détaillée du décompte n’a pas été vérifiée ici. L’Arcom a examiné une plainte contre ce numéro : elle a relevé que les informations y étaient « étayées par des moyens identifiés ».',
    charts: [
      { titre: 'Occurrences du mot « islam » (2020 – 2024)', unite: '', max: 32000, series: [
        { label: 'CNews', valeur: 30993, f: 'neutre' }, { label: 'franceinfo', valeur: 15587, f: 'neutre' }, { label: 'LCI', valeur: 15325, f: 'neutre' }, { label: 'BFMTV', valeur: 12213, f: 'neutre' } ] },
      { titre: 'Occurrences du mot « immigration » (2020 – 2024)', unite: '', max: 72000, series: [
        { label: 'CNews', valeur: 69000, f: 'neutre' }, { label: 'franceinfo', valeur: 32836, f: 'neutre' }, { label: 'LCI', valeur: 25717, f: 'neutre' }, { label: 'BFMTV', valeur: 24633, f: 'neutre' } ] } ],
    limites: 'Compter un mot ne dit rien de la façon dont le sujet est traité ni du temps d’antenne total de chaque chaîne. La source est un programme de France Télévisions, concurrent des chaînes citées.',
    position: null,
    sources: [
      { titre: 'Puremédias – avant-première du numéro', url: 'https://www.ozap.com/actu/obsessions-de-pascal-praud-temoignage-choc-dune-victime-de-jean-marc-morandini-on-a-vu-le-numero-de-complement-denquete-sur-cnews/652635' },
      { titre: 'Arcom – décision sur le numéro (15/04/2026)', url: 'https://www.arcom.fr/en/find-out-more/legal-area/decisions/programme-complement-denquete-shown-27-november-2025-featuring-interview-france-2' } ],
  },
  {
    id: 'acrimed-conflans', niveau: 'analyse', chaine: 'Grandes matinales (radio et télévision)',
    titre: 'Après l’assassinat de Samuel Paty : qui est invité pour réagir ?',
    constat: 'Selon Acrimed, la semaine suivante, dans onze grandes matinales audiovisuelles, les membres du gouvernement ou de la droite (LR, LREM, centre droit, RN) ont représenté « pas moins de neuf invités sur dix ».',
    periode: 'Octobre 2020', perimetre: 'Onze grandes matinales, radio et télévision',
    methode: 'Recensement manuel par Acrimed des responsables politiques invités pour réagir à l’événement.',
    charts: [ { titre: 'Invités politiques : gouvernement et droite (LR, LREM, centre droit, RN)', unite: '%', max: 100, series: [
      { label: 'Gouvernement et droite', valeur: 90, f: 'neutre' }, { label: 'Autres', valeur: 10, f: 'centre' } ] } ],
    limites: 'Chiffre arrondi (« neuf sur dix »), sur une seule semaine choisie par l’association, qui a une orientation critique assumée. Il mélange radio et télévision.',
    position: null,
    sources: [ { titre: 'Acrimed – « Après Conflans, toujours moins de pluralisme »', url: 'https://www.acrimed.org/Apres-Conflans-toujours-moins-de-pluralisme' } ],
  },
  {
    id: 'acrimed-rn-2019', niveau: 'analyse', chaine: 'BFMTV, CNews, franceinfo, LCI',
    titre: 'Les invitations du Rassemblement national sur les chaînes d’information',
    constat: 'Selon Acrimed, 161 invitations de représentants du RN sur BFMTV, CNews, franceinfo et LCI du 1er janvier au 17 mars 2019, dont 131 sur BFMTV et CNews à elles seules.',
    periode: '1er janvier – 17 mars 2019', perimetre: 'Quatre chaînes d’information en continu',
    methode: 'Décompte manuel d’Acrimed publié en annexe de son article.',
    charts: [ { titre: 'Invitations de représentants du RN (jan. – mars 2019)', unite: '', max: 140, series: [
      { label: 'BFMTV + CNews', valeur: 131, f: 'neutre' }, { label: 'franceinfo + LCI (déduit : 161 – 131)', valeur: 30, f: 'neutre' } ] } ],
    limites: 'Ancien (2019) et décompte d’une association critique. Une présence fréquente ne dit pas comment les invités sont traités. Pas de comparaison avec les invitations des autres partis dans cette source.',
    position: null,
    sources: [ { titre: 'Acrimed – « Les chaînes télé déroulent le tapis rouge devant Marine Le Pen »', url: 'https://www.acrimed.org/Les-chaines-tele-deroulent-le-tapis-rouge-devant' } ],
  },
  {
    id: 'acrimed-europe1', niveau: 'analyse', chaine: 'Europe 1 (« La grande interview »)',
    titre: 'Europe 1 : la grande interview du matin sur quatre mois',
    constat: 'Selon Acrimed, sur 75 invités de « La grande interview » pendant quatre mois, 57 sont des responsables politiques ; 4 seulement sont des élus de gauche (LFI et PCF), soit 7 % des invitations politiques. Acrimed relève aussi 84 % d’hommes (63 sur 75).',
    periode: 'Quatre mois (étude publiée en 2024)', perimetre: '« La grande interview » d’Europe 1, menée par Sonia Mabrouk',
    methode: 'Décompte manuel des invités par Acrimed ; classement des invités par Acrimed.',
    charts: [ { titre: 'Invités politiques de « La grande interview » (57 au total)', unite: '%', max: 100, series: [
      { label: 'Élus de gauche (LFI, PCF) : 4 sur 57', valeur: 7, f: 'gauche' }, { label: 'Autres responsables politiques : 53 sur 57', valeur: 93, f: 'neutre' } ] } ],
    limites: 'Une seule émission, une seule station, une association critique qui qualifie les 71 autres invités sur 75 de « conservateurs, si ce n’est ultra-réactionnaires » : c’est son jugement, pas un classement neutre. Les dates exactes sont à lire dans l’étude.',
    position: null,
    sources: [ { titre: 'Acrimed – « Europe 1 : une matinale au cœur de la contre-révolution réactionnaire »', url: 'https://www.acrimed.org/Europe-1-une-matinale-au-coeur-de-la-contre' } ],
  },
  {
    id: 'acrimed-matinales-2020', niveau: 'analyse', chaine: 'Cinq matinales radio',
    titre: 'Les matinales radio au printemps 2020',
    constat: 'Selon Acrimed, du 17 mars au 30 avril 2020, les libéraux et l’extrême droite ont capté 86 % des invitations politiques des cinq principales interviews matinales radio (287 invitations recensées au total).',
    periode: '17 mars – 30 avril 2020', perimetre: 'Interviews matinales de 7 h 30 à 8 h 45 sur Europe 1, France Inter, franceinfo, RMC et RTL',
    methode: 'Base de données d’Acrimed ; invités répartis en dix familles.',
    charts: [ { titre: 'Invitations politiques des cinq matinales radio', unite: '%', max: 100, series: [
      { label: 'Libéraux + extrême droite', valeur: 86, f: 'droite' }, { label: 'Autres familles (déduit : 100 – 86)', valeur: 14, f: 'neutre' } ] } ],
    limites: 'Ancien (période de confinement, forte présence du gouvernement). Acrimed signale elle-même un biais : Europe 1 compte beaucoup plus d’invités (112) que les autres. Radio uniquement, et association critique.',
    position: null,
    sources: [ { titre: 'Acrimed – « Matinales radio (1/2) : à la recherche du pluralisme »', url: 'https://www.acrimed.org/Matinales-radio-1-2-a-la-recherche-du-pluralisme' } ],
  },
  {
    id: 'acrimed-mobilisation-2020', niveau: 'analyse', chaine: 'Matinales radio et télévision',
    titre: 'Un matin de mobilisation sociale : qui est interrogé ?',
    constat: 'Selon Acrimed, le 3 mars 2020, jour de mobilisation contre le recours au 49.3 sur la réforme des retraites, 9 des 14 responsables politiques interviewés dans les principales matinales (7 h – 9 h) étaient issus de la majorité LREM-Modem, dont 6 membres du gouvernement.',
    periode: '3 mars 2020', perimetre: 'Principales matinales radio et télévision, 7 h – 9 h',
    methode: 'Relevé d’une matinée par Acrimed.',
    charts: [ { titre: 'Responsables politiques interviewés, le 3 mars 2020 (14 au total)', unite: '', max: 14, series: [
      { label: 'Majorité LREM-Modem (dont 6 ministres)', valeur: 9, f: 'centre' }, { label: 'Autres (déduit : 14 – 9)', valeur: 5, f: 'neutre' } ] } ],
    limites: 'Une seule matinée : un échantillon trop petit pour généraliser. Une majorité gouvernementale est naturellement sollicitée pour répondre à une mobilisation contre sa réforme ; l’analyse porte sur le choix des invités plutôt que sur le seul nombre.',
    position: null,
    sources: [ { titre: 'Acrimed – « À quoi ressemble une matinée de mobilisation sociale dans les médias ? »', url: 'https://www.acrimed.org/A-quoi-ressemble-une-matinee-de-mobilisation' } ],
  },
  {
    id: 'manifestations-retraites-2023', niveau: 'analyse', chaine: 'France 3 et chaînes d’information',
    titre: 'Le traitement des manifestations : la focale sur les violences',
    constat: 'En mars 2023, la rédaction nationale de France 3 a elle-même dénoncé une couverture des manifestations contre la réforme des retraites trop centrée sur les « casseurs » et les violences plutôt que sur le fond, après l’ouverture du « 19/20 » du 23 mars. Des travaux universitaires sur les Gilets jaunes décrivent aussi, jusqu’à août 2019, une surreprésentation des violences contestataires à la télévision.',
    periode: '2019 et mars 2023', perimetre: 'Journaux télévisés et chaînes d’information',
    methode: 'Communiqué de la société des journalistes de France 3 (parole interne à la rédaction) et revue de littérature universitaire (Poels et Lefort, 2019, citée dans un article de recherche).',
    charts: [],
    limites: 'Pas de mesure chiffrée comparable entre chaînes dans les sources trouvées. Le communiqué de France 3 est un témoignage de journalistes, pas une étude. Pour une mesure précise, il faudrait un décompte (INA, thèse, étude universitaire) sur les mêmes semaines pour plusieurs chaînes.',
    position: null,
    sources: [ { titre: 'Puremédias (Ozap), 27/03/2023', url: 'https://www.ozap.com/actu/-les-casseurs-font-la-une-les-journalistes-de-france-televisions-denoncent-le-mauvais-traitement-des-manifestations/629819' }, { titre: 'Sociologies (OpenEdition) – représentation des Gilets jaunes', url: 'https://journals.openedition.org/socio/12204' } ],
  },
  {
    id: 'confiance-croix-verian-2026', niveau: 'etude', chaine: 'Tous médias (sondage)',
    titre: 'La confiance des Français dans les médias (baromètre 2026)',
    constat: '61 % des Français estiment qu’il faut se méfier de ce que disent les médias sur les grands sujets d’actualité, alors que 71 % suivent l’actualité avec un grand intérêt. Les journaux télévisés d’information (65 %) et la presse régionale (63 %) restent les plus crédibles ; 73 % souhaitent que les médias donnent davantage la parole aux citoyens.',
    periode: 'Janvier 2026 (39e édition)', perimetre: 'Échantillon de 1 500 personnes, méthode des quotas',
    methode: 'Sondage Verian pour La Croix et La Poste, réalisé depuis 1987 ; questions d’opinion sur la confiance et les attentes.',
    charts: [ { titre: 'Confiance et intérêt (baromètre La Croix – Verian – La Poste, 2026)', unite: '%', max: 100, series: [
      { label: 'Se méfient de ce que disent les médias', valeur: 61, f: 'neutre' }, { label: 'Suivent l’actualité avec un grand intérêt', valeur: 71, f: 'neutre' },
      { label: 'Jugent crédibles les JT d’information', valeur: 65, f: 'neutre' }, { label: 'Jugent crédible la presse régionale', valeur: 63, f: 'neutre' },
      { label: 'Souhaitent que les médias donnent plus la parole aux citoyens', valeur: 73, f: 'neutre' } ] } ],
    limites: 'Un sondage mesure un sentiment, pas ses causes ni la réalité du traitement de l’information. La méfiance est générale (« les médias ») et n’est pas détaillée ici par chaîne.',
    position: null,
    sources: [ { titre: 'Baromètre La Croix – Verian – La Poste 2026 (rapport)', url: 'https://www.veriangroup.com/hubfs/C121003251%20-%20La%20Croix%20-%20Barom%C3%A8tre%20M%C3%A9dias%202025%20-%20Rapport%20final-2.pdf' }, { titre: 'The Media Leader France', url: 'https://fr.themedialeader.com/?p=208979' }, { titre: 'CB News', url: 'https://www.cbnews.fr/node/97972' } ],
  },
  {
    id: 'quotaclimat-cnews-2025', niveau: 'etude', chaine: 'CNews, LCI, BFMTV, franceinfo',
    titre: 'Environnement : la comparaison de QuotaClimat et de la Fondation Jean-Jaurès',
    constat: 'Selon l’étude, 69 % des séquences longues de CNews sur l’environnement abordent une question controversée, contre 34 % pour LCI et franceinfo et 18 % pour BFMTV. Elle relève 98 cas de mésinformation climatique sur les quatre chaînes, dont 63 sur CNews, soit 3,4 cas par heure contre 0,8 (LCI), 0,3 (franceinfo) et 0,1 (BFMTV).',
    periode: 'Juillet 2025 (6 h – 23 h)', perimetre: '460 séquences de plus de 4 minutes, environ 69 heures de programmes sur quatre chaînes d’information',
    methode: 'Visionnage et codage par des analystes (QuotaClimat, avec la Fondation Jean-Jaurès) des séquences, des intervenants, des points de vue et des cas de mésinformation climatique.',
    charts: [
      { titre: 'Séquences sur l’environnement qui abordent une question controversée', unite: '%', max: 100, series: [
        { label: 'CNews', valeur: 69, f: 'neutre' }, { label: 'LCI', valeur: 34, f: 'neutre' }, { label: 'franceinfo', valeur: 34, f: 'neutre' }, { label: 'BFMTV', valeur: 18, f: 'neutre' } ] },
      { titre: 'Cas de mésinformation climatique par heure de couverture', unite: '', max: 4, series: [
        { label: 'CNews', valeur: 3.4, f: 'neutre' }, { label: 'LCI', valeur: 0.8, f: 'neutre' }, { label: 'franceinfo', valeur: 0.3, f: 'neutre' }, { label: 'BFMTV', valeur: 0.1, f: 'neutre' } ] } ],
    limites: 'Un seul mois et quatre chaînes : portée statistique limitée. Le codage repose sur le jugement des analystes, sans mesure de l’accord entre eux. La mésinformation est limitée au climat. Les auteurs sont des acteurs engagés sur le sujet et demandent eux-mêmes une mise en demeure de l’Arcom. L’étude note aussi que CNews ne consacre que 2 % de son temps à l’environnement (4,9 % pour franceinfo), et que la moyenne des quatre chaînes est de 3,4 %.',
    position: null,
    sources: [ { titre: 'QuotaClimat / Fondation Jean-Jaurès – étude « Invisibiliser, polariser, désinformer » (PDF)', url: 'https://www.jean-jaures.org/wp-content/uploads/2026/10/Etude_pluralisme_CNews.pdf' } ],
  },
  {
    id: 'hexagone-matinales-2025', niveau: 'etude', chaine: 'Matinales (France 2, France Inter, CNews, Europe 1)',
    titre: 'Les invités politiques des matinales selon une étude du cabinet Hexagone',
    constat: 'Selon une étude publiée dans Marianne, l’équilibre est globalement respecté dans les matinales du service public : sur France 2, 32 % des invités viennent de la droite, 32 % du centre et 36 % de la gauche ; sur France Inter, la droite arrive en tête (37 %), devant le centre (31 %) et la gauche (19 %). Sur CNews et Europe 1, la même étude relève 75 % de politiques issus de la droite.',
    periode: 'Septembre 2025', perimetre: '158 invités des matinales, classés par courant idéologique (droite, gauche, centre, neutre)',
    methode: 'Classement des invités par le cabinet Hexagone, relayé par Marianne et Puremédias.',
    charts: [ { titre: 'Part des invités issus de la droite', unite: '%', max: 100, series: [
      { label: 'France 2', valeur: 32, f: 'droite' }, { label: 'France Inter', valeur: 37, f: 'droite' }, { label: 'CNews + Europe 1', valeur: 75, f: 'droite' } ] },
      { titre: 'Part des invités issus de la gauche', unite: '%', max: 100, series: [
      { label: 'France 2', valeur: 36, f: 'gauche' }, { label: 'France Inter', valeur: 19, f: 'gauche' } ] } ],
    limites: 'Un seul mois, un cabinet privé dont la méthode complète n’est pas reprise ici ; la base exacte des pourcentages (invités ou politiques) varie selon les chaînes dans l’article. Chiffre CNews + Europe 1 groupé, sans détail par antenne. Cette carte montre que le déséquilibre mesuré n’est pas à sens unique : France Inter est plus à droite qu’à gauche dans cet échantillon.',
    position: null,
    sources: [ { titre: 'Puremédias (Ozap) – relais de l’étude parue dans Marianne', url: 'https://www.ozap.com/actu/temps-de-parole-en-septembre-cnews-et-europe-1-ont-invite-en-matinale-75-de-politiques-issus-de-la-droite/652169' } ],
  },
  {
    id: 'arcom-sanctions-efficacite', niveau: 'analyse', chaine: 'CNews, C8 et audiovisuel',
    titre: 'L’Arcom est-elle efficace ? Ce que disent juristes, parlementaires et régulateur',
    constat: 'En décembre 2024, l’Arcom a écarté C8 de la TNT mais renouvelé CNews, alors qu’une juriste (Camille Broyelle) note un nombre équivalent de rappels à l’ordre, mises en demeure et sanctions en 2024 pour les deux chaînes. Le régulateur dit recourir « de façon très parcimonieuse » au retrait de fréquence. Un rapport du Sénat sur la concentration des médias invite l’Arcom à traiter plus rapidement les procédures de mise en demeure.',
    periode: '2023 – 2026', perimetre: 'Pouvoirs de sanction de l’Arcom envers les chaînes du groupe Bolloré et de l’audiovisuel',
    methode: 'Auditions parlementaires, analyses de juristes et déclarations publiques (Public Sénat, CB News, Europe 1).',
    charts: [],
    limites: 'Pas de mesure unique de « l’efficacité » : une mise en demeure précède une sanction éventuelle et le régulateur invoque la liberté éditoriale. Un député affirme que C8 et CNews ont subi 8 à 10 millions d’euros de sanctions pécuniaires contre aucun centime pour l’audiovisuel public ; ce chiffre est une déclaration d’élu, non vérifiée ici. Les amendes à CNews figurent dans l’onglet « Faits & décisions ».',
    position: 'Le président de l’Arcom a rappelé que le régulateur « n’est pas une autorité de censure » et que la liberté éditoriale prévaut, que le média soit public ou privé.',
    sources: [ { titre: 'Public Sénat – « Fin de C8 : pourquoi la décision de l’Arcom n’est pas de la censure »', url: 'https://www.publicsenat.fr/actualites/societe/fin-de-c8-pourquoi-la-decision-de-larcom-nest-pas-de-la-censure' }, { titre: 'Public Sénat – pouvoirs de l’Arcom', url: 'https://www.publicsenat.fr/actualites/politique/affaire-hanouna-boyard-quels-sont-les-pouvoirs-de-l-arcom-227255' }, { titre: 'CB News – amendes à CNews et C8', url: 'https://www.cbnews.fr/node/86124' }, { titre: 'CB News – audition de Roch-Olivier Maistre', url: 'https://www.cbnews.fr/node/81176' }, { titre: 'Europe 1 – audition à l’Assemblée, 11 décembre 2025', url: 'https://www.europe1.fr/societe/commission-denquete-sur-laudiovisuel-public-le-patron-de-larcom-defend-france-televisions-et-charge-a-nouveau-cnews-874801' } ],
  },
  {
    id: 'cncdh-racisme-medias', niveau: 'officiel', chaine: 'Médias en général (haine et racisme)',
    titre: 'Racisme et discours de haine : ce que dit la CNCDH du rôle des médias',
    constat: 'La Commission nationale consultative des droits de l’homme écrit dans son rapport 2025 que « la banalisation des discours de haine et d’exclusion » sur les réseaux sociaux et « dans certains médias » va dans le sens d’un niveau de racisme exceptionnellement élevé. Elle recommande à l’Arcom de sensibiliser les médias à l’importance d’éviter tout contenu haineux et d’accroître sa politique de sanction (recommandation n° 42). Dès son rapport 2022, elle demandait à l’Arcom d’émettre des rappels à la réglementation en cas d’injure, de diffamation ou d’incitation à la haine, et de renforcer les sanctions contre les médias déjà rappelés à l’ordre ; en 2019, elle interrogeait déjà la responsabilité des « grands médias » dans la propagation de discours de haine.',
    periode: 'Rapports 2019, 2022 et 2025', perimetre: 'Médias audiovisuels et numériques, sans classement par chaîne',
    methode: 'Rapport annuel d’une autorité indépendante remis au Premier ministre, avec recommandations.',
    charts: [],
    limites: 'La CNCDH ne désigne pas ici de chaîne précise : elle parle de « certains médias ». Elle montre un constat et des recommandations, pas une mesure de la part des médias dans le racisme. Les décisions de l’Arcom visant CNews (Crépol, amendes de 2026) sont dans l’onglet Faits.',
    position: 'Les chaînes visées contestent ces décisions (CNews a annoncé un recours devant le Conseil d’État pour l’amende de 200 000 €) et invoquent la liberté éditoriale.',
    sources: [ { titre: 'CNCDH, rapport 2025 sur la lutte contre le racisme', url: 'https://www.cncdh.fr/sites/default/files/2026-07/CNCDH_Rapport%20racisme%202025.pdf' }, { titre: 'CNCDH, rapport 2022 (Essentiels)', url: 'https://www.cncdh.fr/sites/default/files/2023-07/Les%20Essentiels%20Rapport%20Racisme%202022.pdf' }, { titre: 'Acrimed, « la CNCDH reprend les analyses d’Acrimed » (rapport 2019)', url: 'https://www.acrimed.org/Racisme-dans-les-medias-la-CNCDH-reprend-les' } ]
  },
  {
    id: 'gaza-franceinfo-orientxxi-2026', niveau: 'analyse', chaine: 'franceinfo (TV)',
    titre: 'Palestine sur franceinfo TV : une enquête d’Orient XXI et d’Acrimed',
    constat: 'Selon le décompte de cette enquête, l’ambassadeur d’Israël en France est intervenu 8 fois sur franceinfo TV entre septembre 2024 et juin 2026 (plus 2 fois dans « Télématin » sur France 2), contre une seule invitation (en duplex, 4 min 20) pour l’ambassadrice de Palestine. D’octobre 2025 à juin 2026, une journaliste israélienne a été invitée 67 fois en plateau et un correspondant palestinien 10 fois. Les occurrences du mot « Gaza » auraient baissé de 92 % (données INA citées).',
    periode: 'Septembre 2024 – juin 2026', perimetre: 'franceinfo TV (chaîne d’information du service public)',
    methode: 'Décompte des interventions à l’antenne, entretiens avec des journalistes de la chaîne (certains anonymes) et données INA sur le terme « Gaza ». Chiffres tels que rapportés par un site tiers.',
    charts: [ { titre: 'Passages à l’antenne, octobre 2025 – juin 2026 (journalistes)', unite: '', max: 70, series: [
      { label: 'Journaliste israélienne (plateau)', valeur: 67, f: 'neutre' }, { label: 'Correspondant palestinien', valeur: 10, f: 'neutre' } ] },
      { titre: 'Invitations d’ambassadeurs, septembre 2024 – juin 2026', unite: '', max: 10, series: [
      { label: 'Ambassadeur d’Israël', valeur: 8, f: 'neutre' }, { label: 'Ambassadrice de Palestine', valeur: 1, f: 'neutre' } ] } ],
    limites: 'Orient XXI et Acrimed sont des médias critiques ; je n’ai pas retrouvé l’enquête originale et les chiffres viennent d’un relais militant (CAPJPO-EuroPalestine), non vérifiés auprès des auteurs ni de l’INA. Une invitation n’est pas un traitement : le décompte ne dit pas ce qui a été dit ni contredit. Les deux périodes diffèrent selon le graphique.',
    position: 'Selon l’enquête, la direction de franceinfo TV n’a pas répondu à plusieurs sollicitations des auteurs. Aucune réponse de France Télévisions n’est mentionnée dans l’article relayé.',
    sources: [ { titre: 'CAPJPO-EuroPalestine (relais de l’enquête), 01/10/2026', url: 'https://europalestine.com/2026/10/01/une-enquete-pointe-des-desequilibres-dans-la-couverture-de-la-palestine-par-france-info-tv/' } ]
  },
  {
    id: 'gaza-observateurs-jt', niveau: 'analyse', chaine: 'JT de France 2, TF1, M6 et autres',
    titre: 'Gaza et Palestiniens au journal télévisé : ce que comptent les observateurs',
    constat: 'Acrimed a compté, au 20 h de France 2, dix reportages entre le 1er janvier et le 1er octobre 2023 sur le conflit, avec 33 secondes de temps de parole cumulé pour des Palestiniens (chiffre rapporté par une étude sur la couverture médiatique, à partir des données de l’association). En novembre 2025, Politis a décompté 2 minutes 57 sur Gaza dans 56 journaux télévisés sur trois semaines, après la libération des otages israéliens.',
    periode: '2023 – novembre 2025', perimetre: 'Journaux télévisés des chaînes généralistes',
    methode: 'Décomptes de durée par des associations et un magazine, parfois cités de seconde main. Pour une mesure institutionnelle de la place du conflit dans les JT, voir la fiche de l’INA.',
    charts: [],
    limites: 'Un décompte de minutes mesure la place d’un sujet, pas son traitement. Acrimed et Politis sont des acteurs critiques ; les chiffres d’Acrimed proviennent d’un article de synthèse, pas des sources originales que je n’ai pas consultées. Le faible temps consacré à Gaza peut aussi s’expliquer par la couverture d’autres actualités ou par l’accès restreint des journalistes étrangers.',
    position: null,
    sources: [ { titre: 'Institute for Palestine Studies (synthèse citant Acrimed)', url: 'https://www.palestine-studies.org/ar/node/1658321' }, { titre: 'Politis, 12/11/2025', url: 'https://www.politis.fr/articles/2025/11/dans-56-journaux-televises-moins-de-3-minutes-sur-gaza/' }, { titre: 'Acrimed, Médiacritiques n° 49 (janv.-mars 2024)', url: 'https://www.acrimed.org/IMG/pdf/mediacritiques49.pdf' } ]
  },
  {
    id: 'israel-gaza-deux-cotes', niveau: 'analyse', chaine: 'Radio France, CNews, France Télévisions',
    titre: 'Israël, Gaza : des reproches dans les deux sens',
    constat: 'Le sujet est critiqué des deux côtés. D’un côté, des associations de critique des médias dénoncent une place trop faible de la parole palestinienne (voir fiches ci-dessus). De l’autre, l’Arcom a adressé en novembre 2023 une mise en garde à Radio France pour un sketch de Guillaume Meurice sur Benjamin Netanyahou, jugé de nature à nuire à la cohésion sociale, et, en avril 2026, mis en demeure France Télévisions pour des affirmations inexactes sur Zohran Mamdani et sa condamnation des attaques du Hamas, avec des corrections jugées tardives (2 puis 7 jours). Elle avait aussi ouvert la voie à des sanctions contre CNews pour des propos de Zemmour et Klarsfeld sur les musulmans.',
    periode: 'Octobre 2023 – avril 2026', perimetre: 'Radio France, France Télévisions, CNews',
    methode: 'Décisions de l’Arcom rapportées par la presse spécialisée.',
    charts: [],
    limites: 'Ces décisions concernent des séquences précises, pas une mesure globale du traitement du conflit. Elles ne permettent pas de comparer le biais de chaînes entre elles.',
    position: 'Les éditeurs concernés plaident la liberté d’expression humoristique (Meurice) ou, pour France Inter, ont corrigé et la journaliste s’est excusée une semaine plus tard (Mamdani).',
    sources: [ { titre: 'The Media Leader France, 23/11/2023', url: 'https://fr.themedialeader.com/?p=72839' }, { titre: 'Puremédias (Ozap), 25/04/2026', url: 'https://www.ozap.com/actu/manque-d-honnetete-et-de-rigueur-l-arcom-met-en-demeure-france-televisions-apres-une-interview-controversee-de-manuel-bompard/654815' }, { titre: 'CB News : l’Arcom réunit les médias sur la guerre Israël-Hamas', url: 'https://www.cbnews.fr/node/80045' } ]
  },
  {
    id: 'acrimed-retraites-2023-editorialistes', niveau: 'analyse', chaine: 'Presse, radio et télévision',
    titre: 'Réforme des retraites 2023 : la critique d’Acrimed sur les éditorialistes et la parole gouvernementale',
    constat: 'Acrimed estime que la plupart des commentateurs, presse et audiovisuel confondus, ont défendu le projet de réforme dès janvier 2023 et ont continué après l’échec à convaincre ; elle cite notamment les dix éditorialistes invités à déjeuner par Emmanuel Macron et un agenda médiatique polarisé par la parole gouvernementale la veille de la première journée de grève. L’association ajoute que l’Arcom n’y a rien trouvé à redire.',
    periode: 'Janvier – avril 2023', perimetre: 'Presse écrite, matinales radio, télévision',
    methode: 'Analyse qualitative par une association de critique des médias (tracts et revue Médiacritiques).',
    charts: [],
    limites: 'Point de vue militant, sans décompte comparable publié ici ; aucune étude indépendante chiffrée sur le traitement des retraites n’a été retrouvée. Je n’ai pas vérifié la position de l’Arcom. Voir aussi la fiche sur les manifestations (France 3).',
    position: null,
    sources: [ { titre: 'Acrimed, tract « Retraites » n° 2', url: 'https://www.acrimed.org/IMG/pdf/tract_retraites_2.pdf' }, { titre: 'Acrimed, Médiacritiques n° 46 (avr.-juin 2023)', url: 'https://www.acrimed.org/IMG/pdf/mediacritiques46.pdf' } ]
  },
  {
    id: 'ina-jt-israel-palestine', niveau: 'etude', chaine: 'JT du soir (TF1, France 2, France 3, M6, Arte, Canal+)',
    titre: 'Le conflit israélo-palestinien dans les JT, 1995-2023 : l’étude de l’INA',
    constat: 'Avant l’attaque du Hamas du 7 octobre 2023, la couverture du conflit dans les JT était en forte baisse depuis une vingtaine d’années : en moyenne 683 sujets entre 1995 et 2008, contre 230 entre 2009 et juin 2023. Sur plus de 13 000 reportages, brèves et plateaux, Arte en compte 31 %, France 2 22 %, TF1 16 %, France 3 15 %, M6 8 % et Canal+ 7 %. La seconde Intifada (2000-2005) représente environ 44 % des sujets depuis 1995. Les descriptions mentionnent l’armée israélienne dans 13 % des cas et les attentats dans 11 % ; la diplomatie ou la négociation dans 6 %.',
    periode: 'Janvier 1995 – juin 2023', perimetre: 'JT du soir de TF1, France 2, France 3, M6, Arte et Canal+ (Canal+ n’a plus de JT du soir depuis 2018)',
    methode: 'Recherche par mots-clés (Israël, Palestine, Gaza et dérivés) dans les notices documentaires de l’INA ; l’INA précise que ce sont des indicateurs de tendance, non des mesures exactes.',
    charts: [ { titre: 'Part de chaque JT dans les sujets sur Israël et la Palestine (1995-2023)', unite: '%', max: 40, series: [
      { label: 'Arte', valeur: 31, f: 'neutre' }, { label: 'France 2', valeur: 22, f: 'neutre' }, { label: 'TF1', valeur: 16, f: 'neutre' },
      { label: 'France 3', valeur: 15, f: 'neutre' }, { label: 'M6', valeur: 8, f: 'neutre' }, { label: 'Canal+', valeur: 7, f: 'neutre' } ] } ],
    limites: 'Cette étude s’arrête avant le 7 octobre 2023 : elle mesure le volume de sujets, pas le temps de parole des Israéliens et des Palestiniens ni le ton. Les notices comptent des sujets, non des durées, et le corpus dépend de la couverture documentaire de l’INA.',
    position: null,
    sources: [ { titre: 'INA, « Analyse médiatique de 30 ans du conflit israélo-palestinien »', url: 'https://www.ina.fr/ina-eclaire-actu/israel-palestine-television-guerre-medias-conflit-hamas' }, { titre: 'La Revue des médias (INA), « Avant l’attaque du Hamas, le conflit israélo-palestinien avait presque disparu des JT »', url: 'https://larevuedesmedias.ina.fr/hamas-israel-gaza-palestine-television-jt' } ]
  },
  {
    id: 'ina-guerre-gaza-tele-radio', niveau: 'etude', chaine: 'Chaînes d’information et matinales radio',
    titre: 'Deux ans de guerre : la médiatisation baisse, à la télé comme à la radio (INA)',
    constat: 'La Revue des médias (INA) relève que, sur les onze derniers mois étudiés, la couverture de la guerre a reculé de 38 % en occurrences moyennes sur les chaînes d’information et de 33 % sur les matinales radio, par rapport aux onze premiers mois après le 7 octobre. Trois nouveaux pics ont eu lieu : avril 2024 (attaque de l’Iran contre Israël), fin septembre-début octobre 2024 (Liban, Iran) et juin 2025 (opération « Rising Lion »). Entre octobre 2023 et septembre 2024, CNews représente 22 % de la couverture du conflit israélo-palestinien.',
    periode: 'Octobre 2023 – octobre 2025', perimetre: 'Chaînes d’information en continu et matinales radio',
    methode: 'Transcriptions des antennes analysées par l’INA ; occurrences de termes liés au conflit.',
    charts: [ { titre: 'Évolution de la couverture, derniers onze mois par rapport aux onze premiers', unite: '%', max: 40, series: [
      { label: 'Chaînes d’information (baisse)', valeur: 38, f: 'neutre' }, { label: 'Matinales radio (baisse)', valeur: 33, f: 'neutre' } ] } ],
    limites: 'Le volume de mentions ne dit rien du traitement. Je n’ai pas pu lire l’étude complète (accès refusé à la page) : les chiffres viennent des extraits de la page, sans le détail par station ni la méthode complète.',
    position: null,
    sources: [ { titre: 'La Revue des médias (INA), « Deux ans de guerre Israël-Hamas »', url: 'https://larevuedesmedias.ina.fr/guerre-israel-gaza-hamas-conflit-data-mediatisation' }, { titre: 'La Revue des médias (INA), « un an après l’attaque du 7 octobre »', url: 'https://larevuedesmedias.ina.fr/israel-hamas-un-apres-lattaque-du-7-octobre-que-retenir-de-la-mediatisation-du-conflit' } ]
  },
  {
    id: 'thomas-more-matinales-radio-france-2025', niveau: 'etude', chaine: 'France Inter, franceinfo, France Culture (matinales)',
    titre: 'Orientation politique des matinales de Radio France : l’étude de l’Institut Thomas More',
    constat: 'Sur 1 280 chroniques de matinales de Radio France en octobre 2025, l’étude en classe 47 % à gauche, 14 % à droite et 38 % neutres. France Inter (-20,1) et France Culture (-28,9) sont jugées nettement à gauche sur une échelle de -100 à +100, franceinfo (-1,2) proche de la neutralité. Le ton moyen des mentions de personnalités politiques est critique (-1,28 sur une échelle de -10 à +10) : les formations les plus durement traitées sont la droite radicale (-3,04), la gauche radicale (-2,93) et la droite (-2,85), les mieux traitées les écologistes (-0,44) et la gauche modérée (-0,42). La gauche radicale et la droite radicale sont sous-exposées par rapport à leur poids à l’Assemblée (-6,6 et -11,5 points).',
    periode: '1er – 31 octobre 2025', perimetre: 'La Grande Matinale (France Inter), Le 6/9 et Le 9/9h30 (franceinfo), Les Matins (France Culture) ; environ 200 heures, 2 600 prises de parole',
    methode: 'Transcription des podcasts puis notation par des modèles d’IA (Mistral, OpenAI, Gemini) : hostilité ou bienveillance de -10 à +10 par mention, orientation gauche-droite de -100 à +100 par prise de parole.',
    charts: [ { titre: 'Orientation des 1 280 chroniques (octobre 2025)', unite: '%', max: 60, series: [
      { label: 'Classées à gauche', valeur: 47, f: 'gauche' }, { label: 'Neutres', valeur: 38, f: 'neutre' }, { label: 'Classées à droite', valeur: 14, f: 'droite' } ] } ],
    limites: 'Étude d’un think tank, sur un seul mois, notée par des IA : les auteurs reconnaissent des erreurs de transcription, la difficulté à repérer l’ironie et des biais culturels des modèles sur ce qu’est « gauche » ou « droite ». Les moyennes masquent les écarts individuels. Selon les auteurs eux-mêmes, un ton critique envers la classe politique n’est pas en soi un manque de pluralisme. Ne pas confondre avec la mesure officielle de l’Arcom, qui porte sur les temps de parole des responsables politiques.',
    position: 'Le document ne mentionne aucune réponse de Radio France. Le SNJ-CGT de Radio France a critiqué la méthode (une mesure sur un mois de matinales, alors que l’Arcom apprécie l’équilibre des temps de parole sur l’ensemble de l’année).',
    sources: [ { titre: 'Institut Thomas More, rapport n° 33 (24/11/2025)', url: 'https://institut-thomas-more.org/wp-content/uploads/2025/11/202511-ITM-Rapport33.pdf' }, { titre: 'SNJ-CGT Radio France, réaction (05/12/2025)', url: 'https://snjcgt.fr/wp-content/uploads/sites/11/2025/12/SNJ-CGT-RF-IA-5-dec.-25.pdf' } ]
  },
  {
    id: 'ina-matinales-radio-invites-2007-2017', niveau: 'etude', chaine: 'France Inter, Europe 1, RTL, RMC, France Culture (matinales)',
    titre: 'Qui sont les invités des matinales radio ? L’étude de l’INA (2007-2017)',
    constat: 'Entre septembre 2007 et août 2017, la part des invités politiques dans les matinales des radios généralistes est passée de 23,5 % (2007-2008) à 32,1 % (2016-2017). Près de 80 % des invités sont des hommes. RMC en reçoit le plus (46,4 % d’invités politiques) ; France Culture le moins (12,3 %), la station laissant la parole en priorité à des chercheurs en sciences humaines.',
    periode: 'Septembre 2007 – août 2017', perimetre: 'Matinales de France Inter, Europe 1, RTL, RMC et France Culture, en semaine et le week-end',
    methode: 'Étude de l’INA sur la liste des invités sous les présidences de Nicolas Sarkozy et de François Hollande.',
    charts: [ { titre: 'Part des invités politiques dans les matinales radio', unite: '%', max: 40, series: [
      { label: '2007-2008', valeur: 23.5, f: 'neutre' }, { label: '2016-2017', valeur: 32.1, f: 'neutre' } ] } ],
    limites: 'Étude ancienne (jusqu’en 2017) : elle ne dit rien de l’équilibre gauche-droite des invités ni de la période actuelle. Je cite ici les chiffres rapportés par Public Sénat et Puremédias, sans avoir lu l’étude complète.',
    position: null,
    sources: [ { titre: 'Public Sénat, « A la radio, les invités politiques ont nettement augmenté en dix ans »', url: 'https://www.publicsenat.fr/actualites/politique/a-la-radio-les-invites-politiques-ont-nettement-augmente-en-dix-ans-141693' }, { titre: 'Puremédias (Ozap), matinales radios', url: 'https://www.ozap.com/actu/matinales-radios-le-nombre-d-invites-politiques-en-nette-hausse-sur-dix-ans/579359' } ]
  },
]
