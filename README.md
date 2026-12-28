# AgriPilot Pro

Gérez parcelles, stocks, récoltes, ventes, budgets et équipes sur votre PC et votre téléphone Android, même sans Internet.

![Tableau de bord d'AgriPilot Pro](docs/img/partage.png)

## Télécharger

Les fichiers sont dans l'onglet [Releases](../../releases/latest) :

- **Windows 10 et 11 (64 bits)** : `AgriPilot-Pro-Setup-1.16.1.exe`
- **Android 8 et plus récent** : `AgriPilot-Terrain-1.2.0.apk`
- **Contrôle des fichiers** : `SHA-256.txt`

Pour vous guider : [installer AgriPilot](guides/INSTALLATION.md).

## Ce que contient ce dépôt

Le site de présentation (`docs/`), les guides et les versions à télécharger. Le code du logiciel n'est pas public.

Pour modifier le site : changez une page de `modele/` ou `site.json`, puis lancez `node outils/construire-site.mjs`. À chaque nouvelle version, changez `versionPc` ou `versionMobile` : les noms des fichiers à télécharger les reprennent.

Les mentions légales reprennent `editeur` et `assistance` de `site.json`. Quand la confidentialité, les mentions légales ou les conditions changent, mettez aussi `dateLegale` à jour.

## Droits

AgriPilot Pro : tous droits réservés. Les polices Fraunces et Inter sont sous licence SIL Open Font License 1.1.
