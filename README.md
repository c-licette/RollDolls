# RollDolls

Site de création de fiche de personnage pour le JDR **DamnedDolls** (projet Ynov) : création guidée, sauvegarde sur un compte, export PDF et bibliothèque partagée.

## Stack

- **Front** (`web/`) : Vue 3, Vite, TypeScript, Pinia, Vue Router
- **API** (`api/`) : NestJS, MikroORM, PostgreSQL
- **Partagé** (`shared/`) : types TypeScript communs au front et à l'API
- **Outils** : npm workspaces, Docker, Oxlint, ESLint, Prettier, Vitest, GitHub Actions

## Prérequis

- Node.js 24.15 ou plus récent
- Docker Desktop, lancé
- Git

## Lancer le projet en local

```bash
npm install
docker compose up -d
cp api/.env.example api/.env          # Windows PowerShell : Copy-Item api\.env.example api\.env
npm run migration:up -w api
npm run dev:api                        # puis, dans un 2e terminal : npm run dev:web
```

- API : http://localhost:3000
- Front : http://localhost:5173

## Commandes utiles

| Commande                          | Rôle                                     |
| --------------------------------- | ---------------------------------------- |
| `npm run lint`                    | Vérifie le code des 3 workspaces         |
| `npm run fix -w web`              | Corrige automatiquement le lint du front |
| `npm run format`                  | Formate tout le repo avec Prettier       |
| `npm test`                        | Lance les tests unitaires                |
| `npm run build`                   | Compile shared, api et web               |
| `npm run migration:create -w api` | Crée une migration à partir des entités  |
| `npm run seed -w api`             | Remplit la base avec le contenu de jeu   |
| `docker compose down`             | Arrête la base de données                |

## Structure

```
RollDolls/
├── api/        API NestJS
├── web/        Front Vue
├── shared/     Types partagés
├── .github/    CI et modèles d'issue et de PR
└── docker-compose.yml
```

## Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md).
