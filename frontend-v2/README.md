# Front-end v2

Nouvelle base de migration du portfolio, isolée du site HTML public et du front React existant.

## Stack

- React + TypeScript + Vite
- Tailwind CSS 3
- Lucide React
- Framer Motion

## Développement local

```powershell
cd frontend-v2
npm install
npm run dev
```

Le dossier `assets/` à la racine du dépôt est utilisé comme répertoire public. Pour connecter les futurs appels API, copier `.env.example` vers `.env.local` et configurer `VITE_API_BASE_URL`.

## Vérification

```powershell
npm run check
npm run build
```
