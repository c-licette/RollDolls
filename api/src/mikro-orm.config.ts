import { defineConfig } from '@mikro-orm/postgresql';
import { Migrator } from '@mikro-orm/migrations';
import { SeedManager } from '@mikro-orm/seeder';

// Charge api/.env (fonction native de Node, pas besoin de dotenv)
try {
  process.loadEnvFile();
} catch {
  // Pas de fichier .env : les variables viennent de l'environnement (CI, prod)
}

export default defineConfig({
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT ?? 5432),
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  dbName: process.env.DATABASE_NAME,
  entities: ['dist/**/*.entity.js'],
  entitiesTs: ['src/**/*.entity.ts'],
  discovery: { warnWhenNoEntities: false },
  extensions: [Migrator, SeedManager],
  migrations: { path: 'dist/migrations', pathTs: 'src/migrations' },
  seeder: { path: 'dist/seeders', pathTs: 'src/seeders' },
  debug: process.env.NODE_ENV !== 'production',
});
