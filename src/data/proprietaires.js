// Qui possède quoi (télévision et radio). Parts de capital variables selon la source et la date ; consulté le 9 décembre 2026.
export const SRC = {
  eco: { titre: 'L’Essentiel de l’Éco, « À qui appartiennent les médias français ? »', url: 'https://lessentieldeleco.fr/8461-a-qui-appartiennent-les-medias-francais/' },
  arg: { titre: 'Argent & Pouvoir, « À qui appartiennent les médias en France ? »', url: 'https://argentetpouvoir.com/enquetes/medias-milliardaires/' },
  geo: { titre: 'Geopix, « Qui possède les médias français ? »', url: 'https://geopix.blog/qui-possede-les-medias-francais-milliardaires/' },
  luc: { titre: 'Lucide, « Qui possède les médias français ? »', url: 'https://lucideinfo.fr/proprietaires' },
  ps:  { titre: 'Public Sénat, « Fin de C8 : pourquoi la décision de l’Arcom n’est pas de la censure »', url: 'https://www.publicsenat.fr/actualites/societe/fin-de-c8-pourquoi-la-decision-de-larcom-nest-pas-de-la-censure' },
  an:  { titre: 'Assemblée nationale, avis budgétaire 2026 sur l’audiovisuel public', url: 'https://www.assemblee-nationale.fr/dyn/17/rapports/cion-cedu/l17b2043-ti_rapport-avis.pdf' },
}

export const LIGNES = [
  { medias: 'TF1, LCI (et TMC, TFX)', groupe: 'Groupe TF1', actionnaire: 'Bouygues', detail: 'Environ 43 % à 47 % du capital selon la source et la date (47,4 % au 30 juin 2026 selon L’Essentiel de l’Éco). Groupe coté en Bourse.', src: ['eco', 'arg'] },
  { medias: 'M6 (W9, 6ter, Gulli), RTL', groupe: 'Groupe M6', actionnaire: 'Bertelsmann ; CMA CGM (minoritaire)', detail: 'Bertelsmann environ 48 % ; CMA CGM environ 10 à 11 % du capital, participation minoritaire.', src: ['arg', 'eco'] },
  { medias: 'BFMTV, RMC', groupe: 'RMC BFM, CMA Media', actionnaire: 'Famille Saadé (CMA CGM)', detail: 'Racheté en 2024 à Altice (Patrick Drahi), pour 1,55 milliard d’euros selon Geopix.', src: ['geo', 'arg'] },
  { medias: 'CNews, CStar, Canal+', groupe: 'Groupe Canal+', actionnaire: 'Vincent Bolloré (premier actionnaire)', detail: 'Environ 30 à 31 % du capital selon les sources. Canal+ est coté à Londres depuis le 16 décembre 2024.', src: ['eco', 'arg'] },
  { medias: 'Europe 1 (et JDD)', groupe: 'Lagardère', actionnaire: 'Vincent Bolloré, via Louis Hachette Group', detail: 'Louis Hachette Group détient 66,53 % de Lagardère selon Lucide ; Bolloré en est l’actionnaire de référence.', src: ['luc', 'geo'] },
  { medias: 'C8', groupe: 'Groupe Canal+ (ancien)', actionnaire: 'Bolloré (ancien actionnaire de référence)', detail: 'Fréquence TNT non reconduite en 2025 par l’Arcom : la chaîne n’émet plus.', src: ['ps'] },
  { medias: 'France 2, France 3, franceinfo, France Inter, Radio France', groupe: 'Audiovisuel public', actionnaire: 'État (financement public)', detail: 'France Télévisions et Radio France sont financées par des fonds publics ; leur budget est examiné chaque année au Parlement.', src: ['an'] },
]
