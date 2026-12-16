# RollDolls

## Lancer le projet en local

1. `npm install`
2. `docker compose up -d`
3. Copier `api/.env.example` en `api/.env`
4. `npm run migration:up -w api`
5. `npm run dev:api` et `npm run dev:web`
