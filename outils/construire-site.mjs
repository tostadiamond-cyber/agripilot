// Fabrique docs/index.html à partir de modele/index.html et de site.json.
// Tant que « depot » est vide, le site s'affiche en mode aperçu : aucun lien de téléchargement n'est actif.
import { readFileSync, writeFileSync } from 'node:fs'
const racine = new URL('../', import.meta.url)
const lire = (f) => readFileSync(new URL(f, racine), 'utf8')
const c = JSON.parse(lire('site.json'))
const html = (t) => String(t).replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x])
if (c.depot && !/^[\w.-]+\/[\w.-]+$/.test(c.depot)) throw new Error('site.json : « depot » doit être de la forme compte/depot')
const [compte, nom] = c.depot.split('/')
const base = c.depot ? `https://github.com/${c.depot}` : ''
// L'adresse porte le numéro de version : créer une nouvelle version ne casse jamais les boutons déjà en ligne.
const fichier = (f) => (base ? `${base}/releases/download/v${c.versionPc}/${f}` : '#telecharger')
const a = c.assistance ?? {}
const chiffres = String(a.whatsapp ?? '').replace(/\D/g, '')
if (chiffres && !/^\d{10,15}$/.test(chiffres)) throw new Error('site.json : « whatsapp » doit être complet, indicatif compris (+224…)')
if (a.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a.email)) throw new Error('site.json : « email » incorrect')
const message = encodeURIComponent("Bonjour, j'ai besoin d'aide avec AgriPilot Pro.")
const moyens = [
  chiffres && `<li><h3>WhatsApp</h3><p>${html(a.whatsapp)}</p><a class="bt p" href="https://wa.me/${chiffres}?text=${message}" target="_blank" rel="noopener">Écrire sur WhatsApp</a></li>`,
  a.email && `<li><h3>E-mail</h3><p>${html(a.email)}</p><a class="bt s" href="mailto:${html(a.email)}">Écrire un e-mail</a></li>`,
  a.adresse && `<li><h3>Adresse</h3><p>${html(a.adresse)}</p></li>`
].filter(Boolean)
const assistance = `<section class="b aide" id="assistance"><div class="c"><h2>Une question ? Écrivez-nous</h2>
<p class="intro">Décrivez l'écran concerné et joignez une photo ou une capture : la réponse sera plus rapide.</p>
${moyens.length ? `<ul class="moyens">${moyens.join('')}</ul>` : '<p class="ferme">Le numéro WhatsApp et l’adresse e-mail de l’assistance seront affichés ici.</p>'}</div></section>`
const valeurs = {
  ASSISTANCE: assistance,
  SITE: base ? `https://${compte.toLowerCase()}.github.io/${nom}/` : '',
  WINDOWS: fichier(`AgriPilot-Pro-Setup-${c.versionPc}.exe`),
  ANDROID: fichier(`AgriPilot-Terrain-${c.versionMobile}.apk`),
  NOTE: base ? `Version ${html(c.versionPc)} pour Windows, ${html(c.versionMobile)} pour Android` : 'Aperçu du site : le téléchargement ouvrira à la publication.',
  FERME: base ? '' : '<p class="ferme">Aperçu du site : les boutons seront actifs à la publication.</p>',
  VERSION_PC: html(c.versionPc), VERSION_MOBILE: html(c.versionMobile),
  BADGE: c.irrigationDisponible ? '' : '<span class="bientot">Prochaine version</span>',
  CONTACT: '<a href="#assistance">Assistance</a>',
  LIENS: base ? `<a href="${base}/releases">Toutes les versions</a>` : ''
}
for (const f of ['index.html', 'guide.html']) {
const page = lire('modele/' + f).replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in valeurs)) throw new Error(`Valeur inconnue : ${k}`)
  return valeurs[k]
})
// Espaces insécables, pour qu'un guillemet ou un « ? » ne parte jamais seul à la ligne
writeFileSync(new URL('docs/' + f, racine), page.replace(/« /g, '«\u00a0').replace(/ (?=[»?!:;](?![^<]*[{}]))/g, '\u00a0'))
}
console.log(base ? `Site prêt pour ${base}` : 'Site en mode aperçu (site.json : « depot » est vide)')
