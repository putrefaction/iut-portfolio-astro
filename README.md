# Portfolio - base de départ (Astro + Tailwind)

## Installation

```sh
npm install
npm run dev
```

Le site est alors disponible sur http://localhost:4321

## Version de Node

Il faut **Node 22 minimum** (22, 24 et les versions suivantes conviennent).
Pour l'installer : https://nodejs.org (version LTS).

À chaque `npm install`, votre version de Node est écrite dans le fichier
`.node-version`. Le déploiement s'en sert pour construire le site avec la même
version que votre ordinateur. Si `.node-version` apparaît modifié dans git,
commitez-le.

Vous travaillez sur deux ordinateurs avec des versions de Node différentes et
`git pull` refuse à cause de `.node-version` ? Lancez
`git checkout -- .node-version`, puis recommencez le `git pull`.

## Structure

```text
.github/workflows/
└── deploy.yml               # Déploiement automatique sur le FTP
.node-version                # Votre version de Node (mise à jour par npm install)
scripts/
└── write-node-version.mjs   # Écrit .node-version après chaque npm install
src/
├── database/
│   └── projects.json        # Les données de vos projets
├── layouts/
│   └── Layout.astro         # Structure commune (head, nav, footer)
├── pages/
│   ├── index.astro          # Page d'accueil            → /
│   └── projets/
│       ├── index.astro      # Liste des projets         → /projets
│       └── [slug].astro     # Page d'un projet          → /projets/projet-1
└── styles/
    └── global.css           # Import de Tailwind
```

## Ajouter un projet

Ajoutez un objet dans `src/database/projects.json`. Le champ `slug` sert à construire
l'URL de la page du projet : il doit être unique, en minuscules, sans espaces ni accents.

```json
{
    "slug": "mon-nouveau-projet",
    "name": "Mon nouveau projet",
    "description": "Description du projet.",
    "image": "https://placehold.co/600x400",
    "technologies": ["Astro", "Tailwind"]
}
```

La page `/projets/mon-nouveau-projet` est générée automatiquement.

## Commandes

| Commande          | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm run dev`     | Lance le serveur de développement         |
| `npm run build`   | Génère le site final dans `./dist/`       |
| `npm run preview` | Prévisualise le site généré               |

## Déploiement sur le FTP

À chaque push sur la branche `main`, GitHub Actions construit le site
(`npm run build`) puis envoie le dossier `dist/` sur votre serveur FTP.

### 1. Activer GitHub Actions

- Dépôt créé avec **« Use this template »** : rien à faire, les Actions sont actives.
- Dépôt créé par **fork** : ouvrez l'onglet **Actions** du dépôt et cliquez sur le
  bouton qui active les workflows.

### 2. Renseigner vos accès FTP

Sur GitHub, dans votre dépôt : **Settings → Secrets and variables → Actions**.

Onglet **Secrets**, bouton **New repository secret** (un secret à la fois) :

| Nom            | Valeur                                         |
| :------------- | :--------------------------------------------- |
| `FTP_SERVER`   | l'adresse du serveur FTP (ex. `ftp.exemple.fr`) |
| `FTP_USERNAME` | votre identifiant FTP                          |
| `FTP_PASSWORD` | votre mot de passe FTP                         |

Onglet **Variables**, bouton **New repository variable** :

| Nom              | Valeur                                                 |
| :--------------- | :----------------------------------------------------- |
| `FTP_REMOTE_DIR` | le dossier du site sur le FTP (ex. `www/`), jamais `/` |

Les secrets ne sont jamais affichés, ni dans le code ni dans les journaux.
N'écrivez jamais vos accès dans un fichier du projet.

> **Attention** : le dossier `FTP_REMOTE_DIR` devient une copie exacte de `dist/`.
> Tout ce qui s'y trouve et qui n'est pas dans `dist/` est **supprimé** à chaque
> déploiement. Pour mettre en ligne un autre fichier (`.htaccess`, CV en PDF…),
> placez-le dans `public/` : il est copié dans `dist/` au moment du build.

### 3. Déployer

- Automatiquement : à chaque push sur `main`.
- À la main : onglet **Actions → Déploiement FTP → Run workflow**.

Tant qu'aucun accès n'est renseigné, le site est quand même construit (ce qui
vérifie qu'il compile), mais il n'est pas envoyé : un message « Déploiement
ignoré » s'affiche dans l'onglet Actions. Si la configuration n'est faite qu'à
moitié (un secret oublié, `FTP_REMOTE_DIR` créé dans l'onglet Secrets au lieu de
Variables…), le déploiement échoue et indique ce qu'il faut corriger.

## Documentation

- Astro : https://docs.astro.build
- Tailwind CSS : https://tailwindcss.com/docs
