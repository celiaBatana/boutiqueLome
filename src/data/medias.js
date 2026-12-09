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
export const ENTREES = [
  // ───────── CNews ─────────
  { id: 'cnews-2021-03-17', chaine: 'cnews', date: '2021-03-17', categorie: 'sanction',
    titre: 'Amende de 200 000 € du CSA après les propos d’Éric Zemmour sur les mineurs isolés',
    resume: 'Le CSA sanctionne CNews pour incitation à la haine et à la violence, après l’émission « Face à l’info » du 29 septembre 2020 où un chroniqueur avait qualifié les mineurs isolés étrangers de « voleurs », « assassins » et « violeurs ». Première sanction financière contre une chaîne d’information selon le CSA. Les recours ont été rejetés par le Conseil d’État (12 juillet 2022).',
    sources: [
      { titre: 'Conseil d’État, n° 451897 (12/07/2022)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2022-07-12/451897' },
      { titre: 'IRIS Merlin – Observatoire européen de l’audiovisuel', url: 'https://merlin.obs.coe.int/article/9184' } ] },
  { id: 'cnews-2022-05-10', chaine: 'cnews', date: '2022-05-10', categorie: 'sanction',
    titre: 'Deux mises en demeure de l’Arcom (décisions 2022-288 et 2022-289)',
    resume: 'L’Arcom met en demeure CNews de respecter l’obligation d’honnêteté et de rigueur de l’information et la maîtrise de l’antenne, après des propos non contredits sur la Seconde Guerre mondiale (« L’heure des pros 2 », 1er février 2022) et sur le Covid-19 (« Les points sur les i »). La mise en demeure du 1er février 2022 a été contestée devant le Conseil d’État, qui l’a confirmée le 4 août 2023.',
    sources: [
      { titre: 'Conseil d’État, n° 465759 (04/08/2023)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2023-08-04/465759' },
      { titre: 'Europe 1 – deux mises en demeure', url: 'https://www.europe1.fr/node/83843' },
      { titre: 'Arcom – décision 2022-288 (JO)', url: 'https://arcom.fr/sites/default/files/2022-05/MeD_Points%20sur%20les%20i.pdf' } ] },
  { id: 'cnews-2024-01-17', chaine: 'cnews', date: '2024-01-17', categorie: 'sanction',
    titre: 'Amende de 50 000 € pour une enquête en ligne présentée comme fiable (« Face à l’info »)',
    resume: 'Le 26 septembre 2022, un classement mondial des villes les plus sûres issu du site Numbeo (alimenté par les déclarations de ses utilisateurs) est présenté sans la prudence nécessaire. L’Arcom sanctionne le manquement à l’honnêteté et à la rigueur de l’information (décision 2024-43). Sanction confirmée par le Conseil d’État le 21 juillet 2025.',
    sources: [
      { titre: 'Arcom – décision 2024-43 (PDF)', url: 'https://arcom.fr/sites/default/files/2024-01/Arcom-Decision-du-17-janvier-2024-portant-sanction-pecuniaire-a-encontre-de-la-Societe-exploitation-un-service-information-S.E.S.I.pdf' },
      { titre: 'Conseil d’État, n° 492834 (21/07/2025)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-07-21/492834' } ] },
  { id: 'cnews-2024-02-13', chaine: 'cnews', date: '2024-02-13', categorie: 'polemique',
    titre: 'Pluralisme : le Conseil d’État examine le recours de Reporters sans frontières',
    resume: 'RSF contestait le refus de l’Arcom d’adresser une mise en demeure à CNews en matière d’honnêteté et de pluralisme. Le Conseil d’État rend sa décision le 13 février 2024 ; l’Arcom réexamine ensuite la saisine et, le 24 juillet 2024, adresse à la chaîne une mise en garde sur le pluralisme.',
    sources: [
      { titre: 'Conseil d’État, n° 463162 (13/02/2024)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-02-13/463162' },
      { titre: 'Arcom – réexamen de la saisine de RSF', url: 'https://www.arcom.fr/se-documenter/espace-juridique/decisions/reexamen-de-la-saisine-de-lassociation-reporters-sans-frontieres-rsf' } ] },
  { id: 'cnews-2024-07-03', chaine: 'cnews', date: '2024-07-03', categorie: 'sanction',
    titre: 'Amende de 20 000 € pour des propos sur le climat (« Punchline été »)',
    resume: 'Sanction de l’Arcom (décision 2024-656) liée à des propos tenus dans l’émission du 8 août 2023 sur le dérèglement climatique, pour manquement à l’honnêteté et à la rigueur de l’information. Le Conseil d’État a rejeté le recours de la chaîne le 6 novembre 2025.',
    sources: [
      { titre: 'Arcom – décision (PDF)', url: 'https://arcom.fr/sites/default/files/2024-07/Arcom%20-%20Sanction%20p%C3%A9cuniaire%20Punchline%20Et%C3%A9%208%20ao%C3%BBt%202023.pdf' },
      { titre: 'Conseil d’État, n° 497471 (06/11/2025)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-11-06/497471' } ] },
  { id: 'cnews-2024-11-13', chaine: 'cnews', date: '2024-11-13', categorie: 'sanction',
    titre: 'Deux amendes : 100 000 € (« En quête d’esprit ») et 50 000 € (« Morandini Live »)',
    resume: 'L’Arcom sanctionne CNews pour des propos jugés inexacts : l’avortement présenté, sans contradiction, comme la première cause de mortalité dans le monde (émission du 25 février 2024), et des faits inexacts dans « Morandini Live » du 28 septembre 2023. Le montant tient compte des mises en demeure et sanctions antérieures.',
    sources: [
      { titre: 'IRIS Merlin – décisions 2024-1011 et 2024-1012', url: 'https://merlin.obs.coe.int/article/10209' },
      { titre: 'The Media Leader', url: 'https://fr.themedialeader.com/larcom-sanctionne-cnews-damendes-de-150-000-euros/' } ] },
  { id: 'cnews-2025-11-06', chaine: 'cnews', date: '2025-11-06', categorie: 'condamnation',
    titre: 'Le Conseil d’État rejette les recours de CNews contre deux sanctions',
    resume: 'Le Conseil d’État rejette les requêtes de la société éditrice contre la sanction de 20 000 € (décision 2024-656) et celle de 50 000 € (décision 2024-401).',
    sources: [
      { titre: 'Conseil d’État, n° 497471', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-11-06/497471' },
      { titre: 'Conseil d’État, n° 495634', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2025-11-06/495634' } ] },
  { id: 'cnews-2025-12-30', chaine: 'cnews', date: '2025-12-30', categorie: 'sanction',
    titre: 'Mise en demeure de l’Arcom pour deux séquences jugées discriminatoires',
    resume: 'Décision publiée au Journal officiel le 30 décembre 2025 : l’Arcom estime que des propos tenus à l’antenne pouvaient encourager des comportements discriminatoires et que le présentateur « a pris le parti de la personne les ayant tenus ». La chaîne n’avait pas souhaité réagir dans l’immédiat.',
    sources: [
      { titre: 'Puremédias (Ozap)', url: 'https://www.ozap.com/actu/ces-propos-vehiculent-de-nombreux-stereotypes-larcom-met-en-demeure-cnews-pour-deux-sequences-incitant-a-la-discrimination/653080' },
      { titre: 'Orange – relais de l’AFP', url: 'https://divertissements.orange.fr/tv/actu-tv-media/ces-propos-vehiculent-de-nombreux-stereotypes-l-arcom-met-en-demeure-cnews-pour-deux-sequences-incitant-a-la-discrimination-CNT000002mpvxv.html' } ] },
  { id: 'cnews-2026-06-12', chaine: 'cnews', date: '2026-06-12', categorie: 'sanction',
    titre: 'Mise en demeure de l’Arcom pour manquement au pluralisme',
    resume: 'Après une saisine de RSF (15 janvier 2026) et le visionnage de 168 heures de programmes (1er mars – 1er avril 2025), l’Arcom met CNews en demeure de respecter le pluralisme des courants de pensée et d’opinion. Décision rendue publique le 15 juin 2026 ; la mise en demeure précède toute éventuelle sanction financière.',
    sources: [
      { titre: 'Arcom – décision du 12 juin 2026', url: 'https://www.arcom.fr/en/find-out-more/legal-area/decisions/decision-12-june-2026-issuing-formal-notice-company-operating-information-service' },
      { titre: 'Vie-publique.fr', url: 'https://www.vie-publique.fr/en-bref/303714-larcom-adresse-une-mise-en-demeure-la-chaine-cnews' },
      { titre: 'RSF', url: 'https://rsf.org/fr/contr%C3%B4le-du-pluralisme-en-france-une-d%C3%A9cision-sans-pr%C3%A9c%C3%A9dent-de-l-arcom-%C3%A0-l-encontre-de-cnews' } ] },

  // ───────── BFMTV ─────────
  { id: 'bfmtv-2023-11-28', chaine: 'bfmtv', date: '2023-11-28', categorie: 'rectificatif',
    titre: 'BFMTV présente ses excuses après avoir déformé des propos de Dominique de Villepin',
    resume: 'Le 26 novembre 2023, dans « 120 minutes », le présentateur Ronald Guintrange soumet au président du Crif, Yonathan Arfi, des propos attribués à Dominique de Villepin (« Quotidien », 23 novembre) en les résumant par « Il dénonce la domination de la finance juive ». Selon Puremédias, la phrase affichée à l’écran ne faisait aucune référence à la religion juive. Le 28 novembre, la chaîne publie un communiqué : « une formulation inexacte et malheureuse a été utilisée concernant des propos de Dominique de Villepin ». Puremédias qualifie ces excuses de « service minimum ».',
    sources: [
      { titre: 'Puremédias (Ozap), 28/11/2023', url: 'https://www.ozap.com/actu/-il-denonce-la-domination-de-la-finance-juive-bfmtv-presente-ses-excuses-apres-avoir-deforme-des-propos-de-dominique-de-villepin/639973' } ] },
  { id: 'bfmtv-2024-04-03', chaine: 'bfmtv', date: '2024-04-03', categorie: 'sanction',
    titre: 'Mise en demeure de l’Arcom : propos de Dominique de Villepin présentés de façon inexacte (« 120 minutes »)',
    resume: 'Dans « 120 minutes » (26 novembre 2023), les commentaires de l’animateur et de son invité, ainsi qu’un bandeau, présentaient de manière « factuellement inexacte » les propos tenus par l’ancien Premier ministre dans « Quotidien ». L’Arcom met l’éditeur en demeure de respecter l’exigence d’honnêteté et de rigueur de l’information (décision 2024-265, adoptée le 3 avril, publiée le 30 avril 2024). Aucune sanction financière ; la chaîne s’était déjà excusée le 28 novembre 2023.',
    sources: [
      { titre: 'Arcom – mise en demeure', url: 'https://www.arcom.fr/se-documenter/espace-juridique/decisions/emission-120-minutes-diffusee-le-26-novembre-2023-bfm-tv-mise-en-demeure' },
      { titre: 'Puremédias (Ozap), 30/04/2024', url: 'https://www.ozap.com/actu/-la-domination-de-la-finance-juive-bfmtv-mise-en-demeure-par-l-arcom-apres-avoir-deforme-des-propos-de-dominique-de-villepin/643719' },
      { titre: 'Légipresse', url: 'https://www.legipresse.com/011-52422-presentation-inexacte-de-propos-tenus-par-un-ancien-premier-ministre-bfm-tv-mise-en-demeure-par-larcom.html' },
      { titre: 'IRIS Merlin', url: 'https://merlin.obs.coe.int/article/10049' } ] },
  { id: 'bfmtv-2026-02-04', chaine: 'bfmtv', date: '2026-02-04', categorie: 'polemique',
    titre: 'Mise en garde de l’Arcom après une interview sur le conflit irano-israélien',
    resume: 'L’Arcom adresse une simple mise en garde à la chaîne après une interview d’Apolline de Malherbe ; un manquement caractérisé à l’exigence d’honnêteté et de rigueur n’a pas été retenu.',
    sources: [
      { titre: 'Puremédias (Ozap)', url: 'https://www.ozap.com/actu/larcom-intervient-aupres-de-bfmtv-apres-une-interview-dapolline-de-malherbe-au-sujet-du-conflit-irano-israelien/653630' } ] },
  { id: 'bfmtv-2026-08-05', chaine: 'bfmtv', date: '2026-08-05', categorie: 'polemique',
    titre: 'L’Arcom intervient après un commentaire sur La France insoumise (« BFM Première »)',
    resume: 'Décision du 5 août 2026 sur une séquence de janvier 2026 : l’Arcom rappelle l’exigence de rigueur après des « allégations ne reposant sur aucun élément factuel » exprimées par un éditorialiste invité. Rappel à l’ordre, pas de sanction financière.',
    sources: [
      { titre: 'Puremédias (Ozap)', url: 'https://www.ozap.com/actu/des-allegations-ne-reposant-sur-aucun-element-factuel-larcom-intervient-aupres-de-bfmtv-apres-un-edito-sur-la-france-insoumise/656400' },
      { titre: 'Orange', url: 'https://divertissements.orange.fr/tv/actu-tv-media/des-allegations-ne-reposant-sur-aucun-element-factuel-l-arcom-intervient-aupres-de-bfmtv-apres-un-edito-sur-la-france-insoumise-CNT000002rdwru.html' } ] },
  // ───────── Journalistes / chroniqueurs : excuses, rectificatifs, condamnations ─────────
  { id: 'bfmtv-2020-05-19', chaine: 'bfmtv', date: '2020-05-19', categorie: 'polemique',
    titre: 'Avis du CDJM sur l’interview de Juan Branco par Apolline de Malherbe',
    resume: 'Le Conseil de déontologie journalistique et de médiation (CDJM), dans ses tout premiers avis, se prononce sur la séquence du 17 février 2020 diffusée sur BFMTV (affaire Griveaux). Saisi par 23 personnes, il avait écrit à la chaîne, sans réponse à la date de l’avis. L’instance reconnaît que les notions d’agressivité ou de manque d’objectivité sont difficiles à matérialiser, mais se montre plus ferme sur la suite de son analyse. Avis consultatif, sans pouvoir de sanction.',
    sources: [
      { titre: 'Puremédias (Ozap), 20/05/2020', url: 'https://www.ozap.com/actu/interview-de-juan-branco-par-apolline-de-malherbe-le-nouveau-conseil-de-deontologie-charge-la-journaliste/593206' },
      { titre: 'IRIS Merlin – premiers avis du CDJM', url: 'https://merlin.obs.coe.int/article/8939' } ] },
  { id: 'cnews-2022-01-17', chaine: 'cnews', date: '2022-01-17', categorie: 'condamnation',
    titre: 'Éric Zemmour et le directeur de publication de CNews condamnés pour injure raciale et provocation à la haine',
    resume: 'Jugement du tribunal judiciaire de Paris (17e chambre) sur les propos tenus à l’antenne au sujet des mineurs étrangers : le chroniqueur et le directeur de la publication de la chaîne sont condamnés pour injure raciale et provocation à la discrimination et à la haine raciales.',
    sources: [
      { titre: 'Actu-Juridique, 20/01/2022', url: 'https://www.actu-juridique.fr/ntic-numerique-medias-presse/eric-zemmour-et-les-mineurs-etrangers-condamnation-pour-injure-raciale-et-provocation-a-la-discrimination-et-a-la-haine-raciales/' } ] },
  { id: 'cnews-2024-12-11', chaine: 'cnews', date: '2024-12-11', categorie: 'condamnation',
    titre: 'Diffamation envers l’Ined : condamnation confirmée en appel, définitive en cassation (2026)',
    resume: 'Jugés pour des propos tenus dans « Face à l’info » (2 avril 2021) selon lesquels l’Ined « trafique les chiffres », Éric Zemmour (complicité de diffamation publique) et le directeur de publication de CNews (diffamation publique envers une administration publique) ont été condamnés le 29 janvier 2024 à 1 500 € d’amende avec sursis chacun. La cour d’appel de Paris confirme le 11 décembre 2024 ; la Cour de cassation rejette les pourvois le 27 janvier 2026, ce qui rend la condamnation définitive.',
    sources: [
      { titre: 'Communiqué de l’Ined (30/01/2026)', url: 'https://www.ined.fr/fr/actualites/presse/condamnation-definitive-de-monsieur-eric-zemmour-et-de-monsieur-jean-christophe-thiery-de-bercegol-du-moulin-en-sa-qualite-de-directeur-de-publication-de-la-chaine-cnews-pour-diffamation-publique-envers-lined/' },
      { titre: 'News Tank Éducation & Recherche', url: 'https://education.newstank.fr/article/view/428704/ined-eric-zemmour-chaine-cnews-condamnes-cassation-diffamation-publique.html' } ] },
  { id: 'cnews-2026-06-23', chaine: 'cnews', date: '2026-06-23', categorie: 'condamnation',
    titre: 'Diffamation envers la députée Danièle Obono : condamnation définitive',
    resume: 'Propos tenus par Éric Zemmour dans « Face à l’info » en août 2020, accusant la députée LFI de « dire tout son amour pour Mohamed Merah ». Le directeur de la publication de CNews avait été condamné en première instance (amende avec sursis et dommages-intérêts), décision confirmée en appel en janvier 2025 ; le pourvoi en cassation est rejeté le 23 juin 2026.',
    sources: [
      { titre: 'Bonnes Nouvelles – CNews définitivement condamnée', url: 'https://www.bonnes-nouvelles.be/cnews-definitivement-condamnee-pour-les-propos-diffamatoires-deric-zemmour-contre-daniele-obono/' },
      { titre: 'Times of Israël – jugement de première instance', url: 'https://fr.timesofisrael.com/eric-zemmour-condamne-pour-complicite-de-diffamation-a-lencontre-de-daniele-obono/' } ] },
  { id: 'cnews-2026-10-18', chaine: 'cnews', date: '2026-10-18', categorie: 'rectificatif',
    titre: 'Excuses d’une journaliste du JDD après une information démentie par le ministère de l’Intérieur',
    resume: 'Selon Arrêt sur images, trois fausses informations ont été données à l’antenne le 18 octobre. L’une a fait l’objet d’une rectification à l’antenne et d’excuses de la journaliste du JDD à l’origine de l’affirmation, après un démenti du renseignement intérieur.',
    sources: [
      { titre: 'Arrêt sur images – « Sur CNews le 18 octobre, deux journalistes, trois fake news »', url: 'https://www.arretsurimages.net/articles/sur-cnews-le-18-octobre-deux-journalistes-trois-fake-news' } ] },
  { id: 'cnews-2026-10-24', chaine: 'cnews', date: '2026-10-24', categorie: 'rectificatif',
    titre: 'Excuses de CNews après des images présentées comme celles des manifestations de Paris',
    resume: 'Le 24 octobre 2026, des images présentées à l’antenne comme provenant des manifestations parisiennes ont été diffusées pendant de longues minutes avant que la chaîne ne reconnaisse son erreur (« une erreur en régie ») et ne présente ses excuses ; selon CGTV, les images provenaient d’Albanie.',
    sources: [
      { titre: 'CGTV, 24/10/2026', url: 'https://www.cg-tv.com/articles/on-a-fait-une-erreur-en-regie-c-news-presente-ses-excuses-apres-avoir-diffuse-des-images-des-manifestations-de-paris-depuis-l-albanie' } ] },
  { id: 'bfmtv-2026-11-17', chaine: 'bfmtv', date: '2026-11-17', categorie: 'rectificatif',
    titre: 'Rectificatif de Sonia Mabrouk sur un dîner de Jean-Luc Mélenchon',
    resume: 'Dans « 100% Mabrouk », BFMTV annonce un dîner de Jean-Luc Mélenchon avec des patrons du CAC 40 dans un restaurant parisien. L’information était erronée sur le lieu : environ deux heures plus tard, la journaliste fait un « petit rectificatif » à l’antenne. Manuel Bompard (LFI) dénonce une « fake news » ; la chaîne parle d’une erreur de lieu corrigée dès que celui-ci a été précisé.',
    sources: [
      { titre: 'France Mag', url: 'https://www.francemag.fr/article/4127/bfmtv-sonia-mabrouk-manuel-bompard-fake-news-diner-melenchon-drouant' },
      { titre: 'Viralmag', url: 'https://viralmag.fr/erreur-live-bfmtv-sonia-mabrouk-melenchon-colere-bompard/' } ] },
  // ───────── Affaires 2026 : Bagayoko, Rima Hassan ─────────
  { id: 'bfmtv-2026-03-17', chaine: 'bfmtv', date: '2026-03-17', categorie: 'rectificatif',
    titre: 'Apolline de Malherbe s’excuse auprès de Bally Bagayoko après une fausse citation (« la ville des Noirs »)',
    resume: 'Après l’élection de Bally Bagayoko à la mairie de Saint-Denis (15 mars 2026), la journaliste l’interroge dans sa matinale (RMC / BFMTV) sur une phrase qu’il n’avait pas prononcée telle quelle, mal entendue lors d’un entretien sur LCI. Il rectifie en direct (« la ville des rois et du peuple vivant ») ; la journaliste présente ses excuses (« dans le brouhaha du duplex j’avais mal entendu ses propos »). L’Arcom est ensuite intervenue auprès de RMC. Selon le SNJ-CGT, la fausse citation a circulé sur plusieurs chaînes.',
    sources: [
      { titre: 'Puremédias (Ozap) – les excuses', url: 'https://www.ozap.com/actu/jen-suis-desolee-apolline-de-malherbe-presente-ses-excuses-au-nouveau-maire-lfi-de-saint-denis-apres-avoir-repris-une-fake-news-sur-rmc/654196' },
      { titre: 'Puremédias (Ozap) – l’Arcom auprès de RMC', url: 'https://www.ozap.com/actu/la-ville-des-noirs-larcom-intervient-aupres-de-rmc-apres-linterview-de-bally-bagayoko-par-apolline-de-malherbe/656411' },
      { titre: 'SNJ-CGT (communiqué, 01/04/2026)', url: 'https://snjcgt.fr/wp-content/uploads/sites/11/2026/04/SNJ-CGT-CNews-1er-avril-26.pdf' } ] },
  { id: 'cnews-2026-03-28', chaine: 'cnews', date: '2026-03-28', categorie: 'polemique',
    titre: 'Propos sur Bally Bagayoko : séquence jugée raciste, plainte annoncée, CNews conteste',
    resume: 'Après des propos tenus à l’antenne sur le nouveau maire de Saint-Denis (analyse de son « profil psychologique » par un intervenant, puis les mots « mâle dominant » de Michel Onfray), l’élu annonce une plainte et des parlementaires et associations saisissent l’Arcom. La chaîne récuse toute accusation de racisme, parle d’une séquence « tronquée » et d’une « polémique infondée ». Aucune décision de l’Arcom ou de la justice n’est mentionnée dans les sources consultées.',
    sources: [
      { titre: 'Puremédias (Ozap), 29/03/2026', url: 'https://www.ozap.com/actu/cnews-bally-bagayoko-annonce-qu-il-va-porter-plainte-apres-les-propos-denonces-comme-racistes-qui-ont-ete-diffuses-sur-la-chaine/654385' },
      { titre: 'Blick (AFP)', url: 'https://www.blick.ch/fr/monde/france-plainte-du-maire-lfi-de-saint-denis-contre-cnews-id21825528.html' },
      { titre: 'Puremédias (Ozap) – saisine de l’Arcom', url: 'https://www.ozap.com/actu/cnews-est-un-cloaque-raciste-l-arcom-saisie-par-des-parlementaires-pour-des-propos-sur-le-maire-de-saint-denis-diffusees-a-l-antenne/654384' } ] },
  { id: 'cnews-2026-04-04', chaine: 'cnews', date: '2026-04-04', categorie: 'rectificatif',
    titre: 'Pascal Praud s’excuse en direct après avoir accusé BFMTV à tort',
    resume: 'Début avril 2026, l’animateur met en cause la déontologie de BFMTV au sujet d’une question posée à un ministre, puis reconnaît son erreur à l’antenne : « Je présente mes excuses. C’est de ma faute. J’aurais dû vérifier. »',
    sources: [
      { titre: 'Puremédias (Ozap)', url: 'https://www.ozap.com/actu/j-aurais-du-verifier-c-est-de-ma-faute-pascal-praud-attaque-bfmtv-sur-une-fake-news-avant-de-retropedaler-et-s-excuser-en-direct-sur-cnews/654507' },
      { titre: 'Orange', url: 'https://divertissements.orange.fr/tv/actu-tv-media/j-aurais-du-verifier-c-est-de-ma-faute-pascal-praud-attaque-bfmtv-sur-une-fake-news-avant-de-retropedaler-et-s-excuser-en-direct-sur-cnews-CNT000002odHwT.html' } ] },
  { id: 'bfmtv-2026-04-02', chaine: 'bfmtv', date: '2026-04-02', categorie: 'fausse-info',
    titre: 'Garde à vue de Rima Hassan : de la « drogue de synthèse » affirmée dans des bandeaux, puis classement sans suite',
    resume: 'Le 2 avril 2026, après une révélation du Parisien (12h30) reprise par l’AFP (13h57), BFMTV présente la saisie de drogue de synthèse comme un fait, dans une dizaine de bandeaux selon Mediapart (de 16h50 à 19h05). Acrimed relève notamment : Alain Marschall, « drogue dans le sac ! » ; Marc Fauvelle, à 19h05, « 1,9 gramme de drogue de synthèse » ; Olivier Truchot évoquant une « deuxième fois » qu’un député LFI est impliqué dans une affaire de drogue ; un bandeau « Hassan/Ménard : "Ça fait beaucoup de drogués à LFI" ». Le parquet avait parlé de matières « s’apparentant » à du CBD et à de la 3-MMC ; Rima Hassan a toujours affirmé n’avoir que du CBD acheté légalement. Le laboratoire conclut que le produit est du CBD, qui « ne peut pas être caractérisé comme produit stupéfiant » ; la procédure est classée sans suite le 9 avril. Interrogés par Libération, l’AFP et BFMTV estiment n’avoir « rien à se reprocher » ; un journaliste de BFMTV, cité par Mediapart, parle d’un « véritable crash ». Selon Acrimed, la chaîne n’avait pas corrigé ses articles le 4 avril. LFI a saisi l’Arcom ; aucune décision n’est mentionnée dans les sources consultées. Acrimed est une association de critique des médias, Mediapart un journal d’enquête : les qualifications (« fiasco », « désinformation de masse ») sont les leurs.',
    sources: [
      { titre: 'Acrimed – « Rima Hassan et "la drogue" : fiasco médiatique… » (09/04/2026)', url: 'https://www.acrimed.org/Rima-Hassan-et-la-drogue-fiasco-mediatique' },
      { titre: 'Mediapart – « Rima Hassan, la drogue et les médias : autopsie d’un fiasco » (10/04/2026, copie PDF)', url: 'https://universitepopulairetoulouse.fr/IMG/pdf/mediapart_rima_hassan_la_drogue_et_les_medias_autopsie_d_un_fiasco.pdf' },
      { titre: 'RTBF – enquête classée sans suite (09/04/2026)', url: 'https://www.rtbf.be/mot-cle/rima-hassan' },
      { titre: 'Ouest-France – LFI saisit l’Arcom', url: 'https://www.ouest-france.fr/politique/la-france-insoumise/garde-a-vue-de-rima-hassan-lfi-denonce-des-fausses-informations-et-saisit-larcom-9de2fe12-32bc-11f1-9a1c-03e0a2077847' } ] },
  { id: 'cnews-2026-04-02', chaine: 'cnews', date: '2026-04-02', categorie: 'polemique',
    titre: 'Affaire Rima Hassan : « parti de drogués » dans l’émission de Gauthier Le Bret',
    resume: 'Le soir du 2 avril 2026, selon Acrimed, l’émission de Gauthier Le Bret multiplie les formules accusatrices (« Parti de drogués », « nouvel épisode de la triste série narco-LFI »). Mediapart relève que la chaîne a qualifié LFI de « parti de drogués » et lié l’affaire à « un problème d’immigration ». La procédure sur la drogue a ensuite été classée sans suite (9 avril).',
    sources: [
      { titre: 'Acrimed (09/04/2026)', url: 'https://www.acrimed.org/Rima-Hassan-et-la-drogue-fiasco-mediatique' },
      { titre: 'Mediapart (10/04/2026, copie PDF)', url: 'https://universitepopulairetoulouse.fr/IMG/pdf/mediapart_rima_hassan_la_drogue_et_les_medias_autopsie_d_un_fiasco.pdf' } ] },
  { id: 'lci-2026-04-14', chaine: 'lci', date: '2026-04-14', categorie: 'rectificatif',
    titre: 'LCI / Franc-Tireur : le « semi mea culpa » de Caroline Fourest sur l’affaire de la « drogue »',
    resume: 'Le 7 avril, dans « 24h Pujadas », Caroline Fourest affirme sans conditionnel qu’on a « retrouvé de la drogue, pas simplement du CBD mais aussi de la drogue de synthèse » et que « le parquet confirme » ; Acrimed juge ces affirmations fausses. Le 9 avril, Christophe Barbier déclare : « Ah, aucune drogue ? Et pourtant, c’est confirmé ! ». Le 14 avril, sur LCI, Caroline Fourest reconnaît un « semi mea culpa » et David Pujadas dit : « Peut-être qu’on a été vite en besogne ». Le 15 avril, elle écrit que « la presse n’a pas à présenter ses excuses », tout en reconnaissant qu’elle « se doit de rectifier ».',
    sources: [
      { titre: 'Acrimed – « Rima Hassan et "la drogue" (2) » (13/04/2026, mis à jour le 15/04)', url: 'https://www.acrimed.org/Rima-Hassan-et-la-drogue-2-desinformation-de' },
      { titre: 'Mediapart (10/04/2026, copie PDF)', url: 'https://universitepopulairetoulouse.fr/IMG/pdf/mediapart_rima_hassan_la_drogue_et_les_medias_autopsie_d_un_fiasco.pdf' } ] },
  // ───────── Autres chaînes : LCI, France 2, franceinfo ─────────
  { id: 'lci-2022-03-09', chaine: 'lci', date: '2022-03-09', categorie: 'sanction',
    titre: 'Mise en garde de l’Arcom : une chronique des « Matins de LCI » sur le temps de travail des enseignants',
    resume: 'Dans l’émission du 3 décembre 2021, un chroniqueur compare le temps d’enseignement annualisé des professeurs au temps de travail annualisé des actifs aux 35 heures, à partir d’un rapport de la Cour des comptes. L’Arcom relève que ces données ne tiennent pas compte du temps de travail global et estime que la séquence méconnaît les obligations d’honnêteté et de rigueur ainsi que la maîtrise de l’antenne (assemblée plénière du 9 mars 2022, publiée le 7 avril 2022).',
    sources: [ { titre: 'Arcom – « Les matins de LCI » du 3 décembre 2021 : LCI mise en garde', url: 'https://www.arcom.fr/se-documenter/espace-juridique/decisions/emission-les-matins-de-lci-diffusee-le-3-decembre-2021-lci-mise-en-garde' } ] },
  { id: 'lci-2023-03-08', chaine: 'lci', date: '2023-03-08', categorie: 'sanction',
    titre: 'Mise en demeure de l’Arcom (décision 2023-197) : une infographie erronée et les « montages bidons de la télé russe »',
    resume: 'L’Arcom met LCI en demeure de respecter l’honnêteté et la rigueur de l’information après deux séquences. La première : une infographie de « 24h Pujadas » (12 septembre 2022) indiquant à tort qu’un couple au chômage avec enfants pouvait toucher plus qu’un couple de salariés. La seconde, selon Puremédias : des propos sur les « montages bidons de la télé russe » au sujet d’une manifestation parisienne, pour lesquels LCI avait présenté ses excuses à Florian Philippot (« Nous avons commis une erreur hier »). Le 4 décembre 2024, le Conseil d’État juge, sur l’infographie, que la chaîne avait fait les vérifications raisonnables (l’erreur venait du simulateur des CAF, confirmée par Pôle emploi) et que l’Arcom a commis une erreur d’appréciation.',
    sources: [
      { titre: 'Conseil d’État, n° 473875 (04/12/2024)', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-12-04/473875' },
      { titre: 'Le Monde du droit – analyse de l’arrêt', url: 'https://www.lemondedudroit.fr/decryptages/96116-un-media-n-est-pas-fautif-si-l-erreur-vient-de-la-source-institutionnelle-citee.html' },
      { titre: 'Puremédias (Ozap), 29/03/2023', url: 'https://www.ozap.com/actu/-les-montages-bidons-de-la-tele-russe-lci-ecope-d-une-mise-en-demeure-de-l-arcom-pour-avoir-diffuse-une-fausse-info/629918' } ] },
  { id: 'france2-2025-10-13', chaine: 'france2', date: '2025-10-13', categorie: 'rectificatif',
    titre: 'Même erreur aux JT de 13h et 20h : excuses de Léa Salamé et erratum à l’antenne',
    resume: 'Le 13 octobre 2025, les JT ont dit par erreur que Dominique Bernard, professeur tué à Arras, avait été tué après avoir « montré des caricatures de Mahomet à ses élèves ». Léa Salamé présente ses excuses et annonce un erratum à 13h et 20h ; le directeur de l’information rappelle les équipes à « la plus stricte vigilance ». L’Arcom a ensuite agi contre France Télévisions (assemblée plénière du 17 juin 2026, publiée le 7 juillet), sans que la page ne précise la catégorie de la mesure.',
    sources: [
      { titre: 'Puremédias (Ozap), 14/10/2025', url: 'https://www.ozap.com/actu/alexandre-kara-recadre-la-redaction-de-france-televisions-au-lendemain-dune-erreur-dimportance-dans-le-13-heures-de-julian-bugier-et-le-20-heures-de-lea-salame/652019' },
      { titre: 'CBNews', url: 'https://www.cbnews.fr/node/95994' },
      { titre: 'Arcom – « Journal 20h00 » du 13 octobre 2025', url: 'https://www.arcom.fr/en/find-out-more/legal-area/decisions/journal-20h00-programme-shown-13-october-2025-appearance-france-2' } ] },
  { id: 'france2-2025-11-27', chaine: 'france2', date: '2025-11-27', categorie: 'sanction',
    titre: 'Mise en garde de l’Arcom pour un numéro de « Complément d’enquête » (Sénat)',
    resume: 'L’Arcom met France 2 en garde « quant à la nécessité de faire preuve de rigueur et d’honnêteté dans la présentation et le traitement de l’information » à propos d’un numéro diffusé le 19 juin 2025 ; elle regrette l’absence de mise en perspective. Le dossier est transmis au comité d’éthique de France Télévisions.',
    sources: [ { titre: 'Puremédias (Ozap), 29/11/2025', url: 'https://www.ozap.com/actu/larcom-regrette-labsence-de-mise-en-perspective-france-2-mise-en-garde-par-lautorite-pour-un-numero-de-complement-denquete/652668' } ] },
  { id: 'franceinfo-2025-03-24', chaine: 'franceinfo', date: '2025-03-24', categorie: 'rectificatif',
    titre: 'Un journaliste de franceinfo s’excuse après une fausse information donnée en direct',
    resume: 'Le 24 mars 2025, Daïc Audouit présente ses excuses à l’antenne (« J’ai été imprudent. C’est même un euphémisme ») après avoir partagé en direct une information erronée. Puremédias rappelle que la chaîne avait enchaîné les faux pas ces dernières semaines.',
    sources: [ { titre: 'Puremédias (Ozap), 25/03/2025', url: 'https://www.ozap.com/actu/je-nai-pas-mesure-ma-parole-ce-qui-est-grave-un-journaliste-de-franceinfo-sexcuse-apres-un-nouveau-deparage-editorial-a-lantenne/649239' } ] },
  { id: 'franceinfo-2026-04-08', chaine: 'franceinfo', date: '2026-04-08', categorie: 'sanction',
    titre: 'Mise en demeure de France Télévisions après une interview de Manuel Bompard (« Questions politiques »)',
    resume: 'Dans l’émission du 9 novembre 2025, Alix Bouilhaguet accuse le maire de New York Zohran Mamdani d’avoir appelé à « mondialiser l’Intifada », de « botter en touche » sur la condamnation du 7 octobre et de lever des fonds pour l’UNRWA. L’Arcom juge ces affirmations inexactes (elle relève que Mamdani s’était exprimé à plusieurs reprises dans le sens d’une condamnation des crimes du Hamas) et reproche des corrections tardives (le 11 novembre sur le site, le 16 à l’antenne). La journaliste avait reconnu des « formules imprécises et parfois inexactes » et s’était excusée. Décision du 8 avril, publiée le 24 avril 2026.',
    sources: [ { titre: 'Puremédias (Ozap), 25/04/2026', url: 'https://www.ozap.com/actu/manque-d-honnetete-et-de-rigueur-l-arcom-met-en-demeure-france-televisions-apres-une-interview-controversee-de-manuel-bompard/654815' } ] },
  { id: 'franceinfo-2026-10-22', chaine: 'franceinfo', date: '2026-10-22', categorie: 'rectificatif',
    titre: 'Alix Bouilhaguet s’excuse après une erreur sur Jean-Luc Mélenchon',
    resume: 'Le 21 octobre 2026, dans sa chronique, elle affirme que Mélenchon n’avait pas condamné les violences et pillages du 17 octobre ; il avait en fait rapidement pris ses distances. Le 22 octobre, elle s’excuse sur X puis à l’antenne : « J’ai commis une erreur et je m’en excuse ». Il s’agit de ses secondes excuses après l’affaire Mamdani.',
    sources: [ { titre: 'Puremédias (Ozap), 22/10/2026', url: 'https://www.ozap.com/actu/alix-bouilhaguet-franceinfo-presente-encore-ses-excuses-apres-avoir-commis-une-erreur-a-propos-de-jean-luc-melenchon/657594' } ] },
  { id: 'cnews-2026-02-21', chaine: 'cnews', date: '2026-02-21', categorie: 'polemique',
    titre: 'Jeune Garde et vidéosurveillance de Lyon : la mairie dénonce une « fausse information » non corrigée sur CNews',
    resume: 'Le 21 février 2026, dans « 100% politique week-end », Olivier Vial (CERU) affirme que la municipalité de Lyon aurait donné accès à sa vidéosurveillance au mouvement antifasciste dissous La Jeune Garde, fondé par Raphaël Arnault. La mairie parle d’« Une fausse information » qui « n’a pas été corrigée à l’antenne ». La ville et son maire Grégory Doucet saisissent l’Arcom le 22 février. Interrogé par l’AFP, Olivier Vial reconnaît « une phrase peut-être maladroite dans la formulation » et dit avoir voulu questionner un comité de liaison créé par la ville en 2022. Aucune décision de l’Arcom connue à ce jour ; la presse rapporte une plainte annoncée ou déposée, sans trancher. Pas de réaction de CNews dans l’article cité.',
    sources: [ { titre: 'Puremédias (Ozap), 22/02/2026', url: 'https://www.ozap.com/actu/cette-fake-news-na-pas-ete-corrigee-a-lantenne-larcom-saisie-par-la-mairie-de-lyon-apres-des-propos-tenus-sur-cnews/653854' } ] },
  { id: 'france3-2026-02-15', chaine: 'france3', date: '2026-02-15', categorie: 'sanction',
    titre: 'Rappel de l’Arcom à France Télévisions après des propos sur Raphaël Arnault (« Dimanche en politique »)',
    resume: 'Le 15 février 2026, la députée Elsa Faucillon affirme que Raphaël Arnault n’a toujours appelé qu’à la non-violence, sans que sa condamnation de 2022 par le tribunal correctionnel de Lyon soit mentionnée. Selon l’Arcom, les propos n’ont été ni contextualisés ni corrigés par le présentateur : elle rappelle fermement l’éditeur à ses obligations d’honnêteté, de rigueur et de maîtrise de l’antenne. Mesure relayée par un blog média (La Télé crève l’écran) ; à vérifier sur le communiqué de l’Arcom.',
    sources: [ { titre: 'La Télé crève l’écran, juin 2026 (relais d’une décision Arcom)', url: 'https://latelecrevelecran.com/2026/06/l-arcom-intervient-aupres-de-france-televisions-cnews-et-rmc-decouverte.html' } ] },
  { id: 'cnews-2026-06-12-delais', chaine: 'cnews', date: '2026-06-12', categorie: 'polemique',
    titre: 'Des délais de traitement très longs reprochés à l’Arcom dans le dossier pluralisme CNews',
    resume: 'RSF a demandé dès novembre 2021 une mise en demeure de CNews ; le Conseil d’État a imposé un réexamen le 13 février 2024 ; la première mise en demeure de l’Arcom pour défaut de pluralisme date du 12 juin 2026, cinq mois après la saisine du 15 janvier 2026. C’est la lecture de RSF, partie prenante ; l’Arcom n’a pas, à ma connaissance, publié d’explication sur ces délais. Chronologie détaillée dans l’onglet « Délais ».',
    sources: [ { titre: 'RSF, chronologie de la mobilisation', url: 'https://rsf.org/fr/chronologie-de-la-mobilisation-de-rsf-pour-la-protection-du-pluralisme-et-de-l-indépendance-en' }, { titre: 'vie-publique.fr, mise en demeure de CNews', url: 'https://www.vie-publique.fr/en-bref/303714-larcom-adresse-une-mise-en-demeure-la-chaine-cnews' } ] },
]
