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
]
