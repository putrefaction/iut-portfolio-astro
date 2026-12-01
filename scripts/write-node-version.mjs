// Lancé automatiquement après chaque `npm install` (script "postinstall" du package.json).
//
// Écrit votre version de Node dans le fichier `.node-version`, à la racine du projet.
// Le déploiement (GitHub Actions) lit ce fichier pour construire le site avec
// exactement la même version de Node que votre ordinateur.
//
// Si `.node-version` apparaît modifié dans git, commitez-le.

import { writeFileSync } from 'node:fs';

const file = new URL('../.node-version', import.meta.url);

try {
	writeFileSync(file, `${process.versions.node}\n`, 'utf8');
} catch (error) {
	// Ne jamais faire échouer `npm install` pour ça.
	console.warn(`Attention : impossible de mettre à jour .node-version (${error.message}).`);
}
