// Vérifie que les liens cités dans src/data répondent encore.
// Usage (depuis la racine du projet) :  node scripts/verifier-liens.mjs
// Résultat : liste dans le terminal + fichier liens-a-verifier.txt (à ne pas committer).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const DOSSIER = 'src/data'
const urls = new Map() // url -> fichiers
for (const f of readdirSync(DOSSIER).filter(f => f.endsWith('.js'))) {
  const txt = readFileSync(`${DOSSIER}/${f}`, 'utf8')
  for (const m of txt.matchAll(/https?:\/\/[^'"\s)<>]+/g)) {
    const u = m[0].replace(/[.,;]+$/, '')
    if (!urls.has(u)) urls.set(u, new Set())
    urls.get(u).add(f)
  }
}
const liste = [...urls.keys()]
console.log(`${liste.length} liens à tester…\n`)

const UA = 'Mozilla/5.0 (compatible; verif-liens/1.0)'
async function tester(u) {
  const essai = async (methode) => {
    const c = new AbortController()
    const t = setTimeout(() => c.abort(), 15000)
    try { return await fetch(u, { method: methode, redirect: 'follow', signal: c.signal, headers: { 'user-agent': UA } }) }
    finally { clearTimeout(t) }
  }
  try {
    let r = await essai('HEAD')
    if (r.status >= 400) r = await essai('GET') // certains sites refusent HEAD
    return r.status
  } catch (e) { return e.name === 'AbortError' ? 'délai dépassé' : 'erreur réseau' }
}

const resultats = []
let i = 0
async function ouvrier() {
  while (i < liste.length) {
    const u = liste[i++]
    resultats.push([u, await tester(u)])
    process.stdout.write('.')
  }
}
await Promise.all(Array.from({ length: 6 }, ouvrier))

const ko = resultats.filter(([, s]) => typeof s !== 'number' || s >= 400).sort()
const lignes = ko.map(([u, s]) => `${s}\t${u}\t(${[...urls.get(u)].join(', ')})`)
console.log(`\n\n${ko.length} lien(s) à vérifier sur ${liste.length} :\n`)
console.log(lignes.join('\n') || 'Tout répond.')
console.log('\nNote : 403 ou 429 = souvent un site qui refuse les robots, pas un lien mort. Ouvre-le dans ton navigateur avant de conclure.')
writeFileSync('liens-a-verifier.txt', lignes.join('\n') + '\n')
