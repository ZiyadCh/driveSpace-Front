# DriveSpaceFront

Frontend Angular standalone de la plateforme de covoiturage multi-étapes **DriveSpace**.

## Installation

```bash
npm install
```

## Lancement

1. Démarrer l'API backend sur `http://localhost:8081` (endpoint utilisé : `GET /api/trip`).
2. Lancer le serveur de développement :

```bash
npm run start
```

L'application est disponible sur `http://localhost:4200/`. Les appels `/api` sont redirigés vers `http://localhost:8081` via `proxy.conf.json`.

## Build

```bash
npm run build
```

## Tests

```bash
npm run test
```

## Structure du projet

```
src/
├── app/
│   ├── core/
│   │   ├── models/          # Trajet, PointArret, Conducteur, Vehicule
│   │   └── services/        # TrajetService
│   ├── features/
│   │   └── trajets/
│   │       └── pipes/       # trajet-status.pipe.ts
│   ├── shared/
│   │   ├── components/      # header, trajet-list, trajet-card, trajet-filter, trajet-detail
│   │   └── pipes/
│   ├── app.ts / app.html / app.config.ts / app.routes.ts
├── environments/
│   └── environment.ts       # URL de l'API
├── styles.css
└── main.ts
proxy.conf.json              # Proxy de développement /api
angular.json
package.json
```

## Choix techniques

- **Angular standalone** : pas de `NgModule`, les dépendances sont importées directement dans chaque composant.
- **Signals** (`signal`, `computed`, `model`) pour l'état local (trajets, filtres, sélection, prix).
- **Services injectables** (`inject()`) pour les appels HTTP et la logique d'accès aux données.
- **HttpClient + Observable** pour consommer l'API REST.
- **Tailwind CSS** pour un rendu responsive (mobile-first).
- **Proxy de développement** pour éviter les problèmes de CORS et garder une URL relative `/api`.
