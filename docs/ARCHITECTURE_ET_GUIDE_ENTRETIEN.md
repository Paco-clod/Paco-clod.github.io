# Architecture & Guide d'entretien — Portfolio `sodazindj-pacome.me`

> Document de référence personnel. Objectif : pouvoir expliquer chaque brique du projet, du clic visiteur jusqu'à la base de données, et répondre avec assurance en entretien Data & IA / DevOps.

---

## 1. Vue d'ensemble du projet

### À quoi sert ce site ?

`sodazindj-pacome.me` est le portfolio professionnel de **Pacôme Donan SODAZINDJI**, étudiant en Master 1 Data & IA. Il sert à :

- **Présenter son parcours** (expériences, projets, distinctions, certifications).
- **Convertir les visiteurs en contacts** : formulaire de contact, prise de rendez-vous Calendly, lien WhatsApp direct.
- **Démontrer ses compétences techniques** : le site lui-même est une vitrine vivante de son stack (React, TypeScript, FastAPI, MongoDB, CI/CD).

### Le problème résolu

Un portfolio statique ne suffit plus : il fallait un site **rapide, sécurisé, gratuit à l'hébergement, multi-pages, avec un vrai backend** pour recevoir des messages de contact et les stocker proprement — sans payer d'hébergement serveur.

### Schéma du parcours d'une requête

```
                         INTERNET
                            │
                     Visiteur (navigateur)
                            │
                            ▼
              ┌─────────────────────────────┐
              │   GitHub Pages (gratuit)     │
              │   sodazindj-pacome.me        │
              │   ─────────────────────      │
              │   Application React SPA     │
              │   (HTML/CSS/JS compilés)     │
              └──────────────┬──────────────┘
                             │
        ┌────────────────────┼─────────────────────────┐
        │                    │                         │
        ▼                    ▼                         ▼
  Pages statiques     API GitHub publique        Flux RSS publics
  (expériences,       (repos GitHub de           via rss2json.com
   projets, CV,       Paco-clod pour la          (page /news,
   certifications)    section Projets)           aucun stockage)
        │                    │                         │
        └────────────────────┼─────────────────────────┘
                             │
              Formulaire de contact (POST)
                             │
                             ▼
              ┌─────────────────────────────┐
              │  Azure App Service (Linux)   │
              │  api-pacome-sodazindji      │
              │  ─────────────────────      │
              │  FastAPI + Uvicorn/Gunicorn │
              │  (Python 3.11, Docker)      │
              └──────────────┬──────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        MongoDB Atlas   ntfy.sh (push    Variables
        (portfolio_db,  mobile vers     d'environnement
         messages_      le téléphone)   (.env / Azure)
         contact)
```

**En une phrase** : le front est hébergé gratuitement sur GitHub Pages, le backend Python tourne sur Azure App Service, les données persistent dans MongoDB Atlas (cluster gratuit), et chaque message de contact déclenche une notification push sur téléphone via ntfy.sh.

---

## 2. Chronologie de construction (de l'idée à la mise en ligne)

1. **D'abord : un site statique HTML/CSS/JS.** Le portfolio a commencé comme de simples fichiers HTML/CSS/JS (aujourd'hui archivés dans `_legacy_html/`). Simple, mais rigide : chaque page dupliquait le code, pas de composants réutilisables.

2. **Migration vers React + TypeScript + Vite.** Refond complète avec une stack moderne : React pour découper l'UI en composants réutilisables, TypeScript pour sécuriser le code, Vite comme outil de build ultra-rapide. Le tout dans `src/`.

3. **Refonte multi-pages avec React Router.** Ajout de `HashRouter` (obligatoire pour GitHub Pages, qui ne gère pas les routes côté serveur) : routes `/`, `/experience`, `/projets`, `/distinctions`, `/news`, `/contact`.

4. **Backend FastAPI sur Azure.** Création de `backend/main.py` : API REST Python avec FastAPI, hébergée sur **Azure App Service** (plan Linux), déployée via un conteneur Docker (`backend/Dockerfile`) et GitHub Actions.

5. **MongoDB Atlas — audit FinOps.** Les clusters payants (M10, M30) et la base d'exemple `sample_mflix` ont été supprimés pour passer à un **cluster M0 "Free Tier" à 0 €/mois**, base `portfolio_db`, collections `experiences`, `projets_clients`, `messages_contact`. Objectif : un portfolio pro **sans coût fixe**.

6. **Notifications push ntfy.sh.** Ajout de `send_push_notification()` dans `backend/main.py` : chaque message du formulaire déclenche une notification instantanée sur le téléphone, sans service payant ni compte.

7. **Veille technologique sans stockage (`/news`).** Page `NewsPage.tsx` qui agrège des flux RSS publics via `api.rss2json.com` côté client — **zéro base de données**, `Promise.allSettled` pour la résilience.

8. **Correction du déploiement GitHub Pages.** Passage à la source de déploiement **GitHub Actions** (workflow `deploy-frontend.yml`) au lieu du build classique, plus le fichier `public/CNAME` pour le domaine personnalisé `sodazindj-pacome.me`.

9. **SEO.** Ajout de `public/sitemap.xml`, `public/BingSiteAuth.xml`, balises meta dans `index.html`, puis soumission à **Google Search Console** et **Bing Webmaster Tools**.

10. **Audit responsive mobile.** Correction du débordement du Hero sur mobile (412–440 px) : `overflow-x: hidden`, `break-words`, CTA empilés.

---

## 3. Dictionnaire des langages et outils

### Front-End

| Outil | C'est quoi ? | À quoi ça sert ici ? | Pourquoi ce choix ? |
|---|---|---|---|
| **HTML5** | Langage de structure des pages web (comme les fondations d'une maison). | `index.html` : coquille unique contenant `<div id="root">` où React s'injecte. | Standard universel, requis par tout navigateur. |
| **CSS3** | Langage de style (couleurs, mise en page). | `src/index.css` : styles de base, `overflow-x: hidden`, mode sombre. | Indispensable pour le rendu visuel. |
| **TypeScript** | JavaScript avec des types (comme un correcteur orthographique qui vérifie avant l'impression). | Tous les fichiers `src/**/*.ts(x)` : props typées, interfaces (`NewsArticle`, `ContactForm`). | Réduit les bugs, indispensable en équipe et en entretien. |
| **React** | Bibliothèque JS pour construire des interfaces par **composants** (des blocs réutilisables : Navbar, Hero, Footer…). | Toute l'application : chaque page et section est un composant. | Composants réutilisables, écosystème immense, standard industrie. |
| **Vite** | Outil de build/dev ultra-rapide (comme un four qui chauffe en 10 s au lieu de 10 min). | `vite.config.ts`, scripts `dev`/`build` dans `package.json`. Produit le dossier `dist/` déployé. | Build en quelques secondes, HMR (rechargement à chaud) instantané. |
| **Tailwind CSS** | Framework CSS "utility-first" : on écrit les styles directement dans le HTML via des classes (`bg-blue-900`, `flex`, `grid`). | Toutes les classes des composants ; `tailwind.config.js` active `darkMode: 'class'`. | Productivité maximale, design cohérent, pas de fichiers CSS séparés. |
| **Framer Motion** | Bibliothèque d'animations React. | `Hero.tsx` : animations d'apparition (`initial`, `animate`). | Animations fluides sans écrire de CSS complexe. |
| **Lucide Icons** | Bibliothèque d'icônes SVG modernes. | Icônes `Menu`, `Sun`, `Moon`, `Mail`, `RefreshCw`… dans Navbar, Footer, NewsPage. | Icônes légères, cohérentes, tree-shakables. |
| **React Router (`HashRouter`)** | Gère la navigation multi-pages dans une SPA. | `App.tsx` : routes `/`, `/experience`, `/projets`, `/distinctions`, `/news`, `/contact`. | `HashRouter` (et pas `BrowserRouter`) car **GitHub Pages ne supporte pas les routes côté serveur** — l'URL devient `/#/news` au lieu de `/news`. |

### Back-End

| Outil | C'est quoi ? | À quoi ça sert ici ? | Pourquoi ce choix ? |
|---|---|---|---|
| **Python** | Langage de programmation lisible et polyvalent, roi de la Data/IA. | Tout le dossier `backend/`. | Standard de l'écosystème Data & IA, syntaxe claire. |
| **FastAPI** | Framework web Python moderne pour créer des API REST (comme un serveur de restaurant qui prend les commandes et les transmet en cuisine). | `backend/main.py` : routes `GET /`, `POST /api/v1/contact`, `GET /api/v1/experiences`, etc. | Auto-documentation Swagger (`/docs`), validation automatique, async natif, très performant. |
| **Pydantic** | Bibliothèque de validation de données (vérifie que le formulaire reçu est valide avant de le traiter). | `ContactForm` dans `main.py` : `EmailStr`, `Field(min_length=…)`. | Validation déclarative et sécurisée des entrées. |
| **Uvicorn / Gunicorn** | Serveurs d'applications Python. Uvicorn fait tourner FastAPI ; Gunicorn gère plusieurs workers en production. | `Dockerfile` : `gunicorn -w 4 -k uvicorn.workers.UvicornWorker`. | Performance et fiabilité en production. |

### Base de données

| Outil | C'est quoi ? | À quoi ça sert ici ? | Pourquoi ce choix ? |
|---|---|---|---|
| **MongoDB Atlas** | Base de données **NoSQL** : les données sont stockées en documents JSON (comme des fiches flexibles) plutôt qu'en tableaux rigides. | Base `portfolio_db`, collections `experiences`, `projets_clients`, `messages_contact`. | Flexible (pas de schéma rigide), cluster **M0 gratuit**, API REST native, parfait pour un portfolio. |
| **PyMongo** | Pilote Python officiel pour parler à MongoDB. | `backend/main.py` : `MongoClient(MONGO_URI)`, `insert_one`, `find`. | Standard officiel, supporte `srv` (connexion Atlas). |

### Services tiers & intégrations

| Service | C'est quoi ? | Utilisation ici |
|---|---|---|
| **Calendly** | Outil de prise de rendez-vous en ligne. | Iframe embarquée dans `ContactSection.tsx` (`id="calendly"`). |
| **WhatsApp direct** | Lien `wa.me` pré-rempli. | Boutons CTA du Hero et de la page Contact. |
| **rss2json.com** | API qui convertit un flux RSS en JSON. | `NewsPage.tsx` : 6 flux RSS (TechCrunch AI, ActuIA, Blog du Modérateur, Le Monde Informatique, The Hacker News, The Verge). |
| **API GitHub publique** | API REST gratuite de GitHub. | `ProjectsSection.tsx` : `fetch("https://api.github.com/users/Paco-clod/repos…")` pour afficher les dépôts publics en temps réel. |
| **ntfy.sh** | Service de notifications push gratuit (comme un pager open-source). | `backend/main.py` : `send_push_notification()` → POST vers `https://ntfy.sh/{NTFY_TOPIC}`. |

### Cloud, hébergement & DevOps

| Outil | C'est quoi ? | Utilisation ici |
|---|---|---|
| **Git** | Système de gestion de versions (l'historique de chaque modification). | Tout le dépôt. |
| **GitHub** | Plateforme d'hébergement Git + CI/CD. | Dépôt `Paco-clod/Paco-clod.github.io`, workflows, secrets. |
| **GitHub Pages** | Hébergement statique gratuit intégré à GitHub. | Sert le build `dist/` du front. `public/CNAME` → `sodazindj-pacome.me`. |
| **Azure App Service (Linux)** | Hébergement de sites/applications dans le cloud Microsoft. | Fait tourner `backend/main.py` (URL : `api-pacome-sodazindji-…azurewebsites.net`). |
| **GitHub Actions** | CI/CD : automatisation qui build et déploie à chaque `push` sur `main`. | `.github/workflows/deploy-frontend.yml` (→ Pages) et `main_api-pacome-sodazindji.yml` (→ Azure). |
| **Variables d'environnement** | Configurations sensibles injectées au runtime, jamais dans le code. | `MONGO_URI`, `NTFY_TOPIC` dans `backend/.env` et dans les settings Azure. |
| **`.gitignore`** | Liste des fichiers que Git ne doit jamais versionner. | Ignore `.env`, `node_modules`, `dist`, `__pycache__`, `.idea`. |

---

## 4. Carte détaillée des dossiers et fichiers

```
Paco-clod.github.io/
├── index.html                  # Coquille HTML unique (meta SEO, #root, favicon)
├── package.json                # Dépendances npm + scripts (dev, build, lint)
├── vite.config.ts              # Config Vite (plugin React)
├── tailwind.config.js          # Config Tailwind (darkMode 'class', font Inter)
├── postcss.config.js           # Config PostCSS (Tailwind)
├── tsconfig*.json              # Configs TypeScript
├── eslint.config.js            # Règles de lint (react-hooks, react-refresh)
├── CNAME                       # Domaine personnalisé GitHub Pages
├── public/                     # Fichiers servis tels quels (non compilés)
│   ├── CNAME                   # sodazindj-pacome.me
│   ├── sitemap.xml             # Plan du site pour les moteurs de recherche
│   ├── BingSiteAuth.xml        # Vérification Bing Webmaster Tools
│   ├── favicon.svg             # Icône d'onglet
│   └── assets/                 # CV PDF, certificats, photos, logos
├── src/                        # Code source React/TypeScript
│   ├── main.tsx                # Point d'entrée React (createRoot)
│   ├── App.tsx                 # HashRouter + routes + thème clair/sombre
│   ├── index.css               # Styles globaux Tailwind + overflow-x hidden
│   ├── types/portfolio.ts      # Types TypeScript (Experience, Project, Award…)
│   ├── data/fallbackData.ts    # Données statiques de secours (expériences, projets…)
│   ├── pages/                  # Une page par route
│   │   ├── HomePage.tsx        # /
│   │   ├── ExperiencePage.tsx  # /experience
│   │   ├── ProjectsPage.tsx    # /projets
│   │   ├── AwardsPage.tsx      # /distinctions
│   │   ├── NewsPage.tsx        # /news (flux RSS, zéro stockage)
│   │   └── ContactPage.tsx     # /contact
│   └── components/             # Composants réutilisables
│       ├── Navbar.tsx          # Menu + toggle thème + lien actif stylé
│       ├── Footer.tsx          # Pied de page + réseaux sociaux
│       ├── Hero.tsx            # Section d'accueil + CTA
│       ├── ExperienceSection.tsx
│       ├── ProjectsSection.tsx # Fetch API GitHub publique
│       ├── AwardsBento.tsx     # Grille des distinctions
│       ├── ContactSection.tsx  # Formulaire → API Azure + Calendly iframe
│       └── WhatsAppIcon.tsx    # Icône WhatsApp SVG
├── backend/                    # API FastAPI
│   ├── main.py                 # Routes API + MongoDB + notification ntfy
│   ├── seed_data.py            # Script d'import initial des données
│   ├── requirements.txt        # Dépendances Python (fastapi, pymongo, requests…)
│   ├── Dockerfile              # Image Python 3.11 + Gunicorn/Uvicorn
│   └── .env                    # MONGO_URI, NTFY_TOPIC (JAMAIS commité)
├── .github/workflows/          # CI/CD GitHub Actions
│   ├── deploy-frontend.yml     # Build Vite → GitHub Pages
│   └── main_api-pacome-sodazindji.yml  # Deploy → Azure App Service
├── _legacy_html/               # Ancien site statique (archive historique)
└── docs/                       # Documentation (ce fichier)
```

---

## 5. Sécurité et bonnes pratiques appliquées

### Secrets et variables d'environnement

- **`MONGO_URI` et `NTFY_TOPIC` ne sont JAMAIS dans le code ni sur GitHub.** Ils vivent dans `backend/.env` (local) et dans les **Application Settings d'Azure** (production). Le fichier `.env` est listé dans `.gitignore`.
- **Pourquoi ?** Si un mot de passe de base de données fuite sur GitHub, des robots le trouvent en quelques minutes et vident la base. Les variables d'environnement sont la règle d'or : *config ≠ code*.

### `.gitignore`

- **`node_modules/`** : dossier de dépendances npm (des milliers de fichiers régénérables avec `npm install`). L'ignorer évite de polluer Git.
- **`dist/`** : résultat du build Vite, régénéré à chaque `npm run build`.
- **`__pycache__/` et `*.py[cod]`** : fichiers compilés Python temporaires, spécifiques à la machine.
- **`.env`, `.env.*`** : secrets, avec exception `!.env.example` pour pouvoir partager un modèle sans valeurs.

### Résilience (le site ne plante jamais complètement)

- **Front — `Promise.allSettled` dans `NewsPage.tsx`** : au lieu de `Promise.all` (qui échoue entièrement si UN flux RSS tombe), `allSettled` attend tous les flux et retourne les succès **et** les échecs. Un flux indisponible affiche un bandeau d'avertissement, les autres continuent de s'afficher.
- **Back — `try/except` autour de ntfy.sh** : si le service de notification est down ou le réseau coupe, l'erreur est loguée (`print`) mais la réponse `201 Created` est quand même renvoyée. La notification est un bonus, jamais un point de défaillance.
- **`AbortController` dans `ProjectsSection.tsx`** : annule le `fetch` GitHub si l'utilisateur quitte la page (évite les fuites mémoire et les "setState on unmounted component").

### Bonnes pratiques générales

- **TypeScript strict** : les props et réponses API sont typées (`src/types/portfolio.ts`).
- **Validation côté serveur** : Pydantic vérifie `EmailStr`, longueurs min, avant insertion MongoDB.
- **CORS restreint** : `main.py` n'autorise que les origines du portfolio (GitHub Pages, Namecheap, localhost).
- **Lint + build vérifiés** : `npm run lint && npm run build` avant chaque livraison.
- **Accessibilité** : `aria-label`, `role="tab"`, `alt` sur les images, contrastes respectés.

---

## 6. Guide spécial Entretien d'embauche

### Pitch de 60 secondes

> "Je suis Pacôme, étudiant en Master 1 Data & IA. Mon portfolio `sodazindj-pacome.me` n'est pas qu'une vitrine : c'est une application full-stack que j'ai conçue de A à Z. Le front est en React/TypeScript avec Vite et Tailwind, hébergé gratuitement sur GitHub Pages avec un déploiement CI/CD via GitHub Actions. Le backend est une API FastAPI en Python sur Azure App Service, connectée à MongoDB Atlas — que j'ai optimisé en audit FinOps pour passer d'un cluster payant à un cluster gratuit M0, soit 0 € par mois. Chaque message de contact est stocké en base et déclenche une notification push sur mon téléphone via ntfy.sh, sans aucun service payant. J'ai aussi construit une page de veille technologique qui agrège des flux RSS en temps réel côté client, sans base de données. Tout est versionné sur GitHub, avec les secrets isolés en variables d'environnement."

### 10 questions techniques probables + réponses

**1. Pourquoi `HashRouter` et pas `BrowserRouter` ?**
> "GitHub Pages est un hébergement statique : il ne peut pas rediriger `/news` vers `index.html` côté serveur (erreur 404). `HashRouter` met la route dans le hash de l'URL (`/#/news`), qui est géré côté client par React, donc ça fonctionne sans configuration serveur."

**2. C'est quoi une SPA et quel est son inconvénient ?**
> "Single Page Application : une seule page HTML, tout le contenu est injecté en JavaScript. Avantage : navigation instantanée, pas de rechargement. Inconvénient : moins bon pour le SEO (d'où mon sitemap.xml et les meta tags) et le premier chargement peut être plus lourd."

**3. Pourquoi FastAPI plutôt que Flask ou Django ?**
> "FastAPI est async natif (meilleur pour les API à fort trafic), génère automatiquement la documentation Swagger sur `/docs`, valide les données avec Pydantic, et est très performant. Flask est plus simple mais moins complet ; Django est plus lourd pour une simple API."

**4. MongoDB vs SQL : pourquoi ce choix ?**
> "MongoDB stocke des documents JSON flexibles, pas de schéma rigide. Pour un portfolio, les données (expériences, projets, messages) sont hétérogènes et évoluent souvent — pas besoin de tables normalisées. En plus, Atlas offre un cluster gratuit M0, ce qui était crucial pour mon budget zéro."

**5. Explique ton audit FinOps MongoDB.**
> "J'avais des clusters M10 et M30 payants et une base `sample_mflix` d'exemple qui consommait des ressources. J'ai tout supprimé et migré vers un cluster M0 'Free Tier' à 0 €/mois. Résultat : même fonctionnalité, coût divisé par zéro. C'est une démarche FinOps : optimiser le coût cloud sans sacrifier la valeur."

**6. Comment garantis-tu que le site ne plante pas si un service externe tombe ?**
> "Trois niveaux : côté front, `Promise.allSettled` pour les flux RSS (un flux en échec n'empêche pas les autres) ; côté back, `try/except` autour de ntfy.sh (la notification est optionnelle) ; et `AbortController` pour annuler les fetch si l'utilisateur quitte la page."

**7. C'est quoi le CI/CD et comment ça marche chez toi ?**
> "Continuous Integration / Continuous Deployment : à chaque `push` sur `main`, GitHub Actions build automatiquement. Pour le front : `npm ci && npm run build` puis déploiement sur GitHub Pages. Pour le back : création d'un venv Python, install des dépendances, puis `azure/webapps-deploy` vers Azure App Service. Zéro déploiement manuel."

**8. Où sont tes secrets et pourquoi pas dans le code ?**
> "Dans `backend/.env` en local et dans les Application Settings d'Azure en production. Jamais dans GitHub : `.gitignore` exclut `.env`. Si un secret fuite sur GitHub, des bots le trouvent en quelques minutes. C'est la règle d'or : la config ne doit jamais être versionnée."

**9. Pourquoi TypeScript et pas JavaScript pur ?**
> "TypeScript ajoute un typage statique : le compilateur détecte les erreurs avant l'exécution (mauvaise prop, type incorrect). En production, ça réduit les bugs et améliore la maintenabilité. Pour un projet pro, c'est un signal de maturité."

**10. Comment le formulaire de contact fonctionne de bout en bout ?**
> "L'utilisateur remplit le formulaire dans `ContactSection.tsx` → `fetch POST` vers `https://api-pacome-sodazindji-…azurewebsites.net/api/v1/contact` → FastAPI valide avec Pydantic (`ContactForm`) → insertion dans `messages_contact` (MongoDB Atlas) → `asyncio.to_thread` appelle `send_push_notification` vers ntfy.sh → réponse `201 Created`. Si ntfy échoue, l'erreur est loguée mais la réponse reste `201`."

---

*Document généré le 22 décembre 2026 — à maintenir à jour à chaque évolution majeure du projet.*
