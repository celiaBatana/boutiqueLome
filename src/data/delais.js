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
