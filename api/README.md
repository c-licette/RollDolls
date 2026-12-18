<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observer](https://observer.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## Modèle de données – Contenu de jeu

Cette section présente la structure des données utilisées pour représenter le contenu de jeu de RollDolls.

### 1. Entités principales

| Entité | Champs | Description |
|---|---|---|
| `Race` | `id`, `name`, `description`, `image` | Race jouable |
| `Background` | `id`, `name`, `description`, `image` | Passé du personnage |
| `GameClass` | `id`, `name`, `description`, `image` | Classe du personnage |
| `Weapon` | `id`, `name`, `description` | Arme utilisable |
| `Spell` | `id`, `name`, `description`, `category` | Capacité magique |
| `Item` | `id`, `name`, `description`, `type` | Objet utilisable |

Les champs `id` sont les clés primaires. Les champs `name` sont uniques.

Les champs `description` et `image` sont facultatifs lorsqu'ils sont présents.

### 2. Catégories des capacités magiques

L'entité `Spell` regroupe les trois familles de capacités magiques.

| Valeur | Famille |
|---|---|
| `SPELL` | Sortilèges |
| `ALCHEMY` | Alchimie |
| `CORRUPTION` | Corruption |

La catégorie est définie par l'enum `SpellCategory`.

### 3. Types d'objets

L'entité `Item` distingue trois types d'objets.

| Valeur | Type |
|---|---|
| `OBJECT` | Objet |
| `MAGIC_OBJECT` | Objet magique |
| `POTION` | Potion |

Le type est défini par l'enum `ItemType`.

### 4. Tables de compatibilité

Les tables de compatibilité permettent de définir les éléments accessibles selon la race, le passé et la classe d'un personnage.

| Table | Relations |
|---|---|
| `RaceClass` | Race ↔ Classe |
| `BackgroundClass` | Passé ↔ Classe |
| `RaceWeapon` | Race ↔ Arme |
| `ClassWeapon` | Classe ↔ Arme |
| `RaceSpell` | Race ↔ Sort |
| `ClassSpell` | Classe ↔ Sort |

Chaque table possède :
- Un identifiant `id`.
- Deux relations vers les entités concernées.
- Une contrainte d'unicité sur la paire de relations afin d'éviter les doublons.

### 5. Diagramme des relations

```mermaid
erDiagram
    RACE ||--o{ RACE_CLASS : allows
    GAME_CLASS ||--o{ RACE_CLASS : allowed_by

    BACKGROUND ||--o{ BACKGROUND_CLASS : allows
    GAME_CLASS ||--o{ BACKGROUND_CLASS : allowed_by

    RACE ||--o{ RACE_WEAPON : allows
    WEAPON ||--o{ RACE_WEAPON : allowed_by

    GAME_CLASS ||--o{ CLASS_WEAPON : allows
    WEAPON ||--o{ CLASS_WEAPON : allowed_by

    RACE ||--o{ RACE_SPELL : allows
    SPELL ||--o{ RACE_SPELL : allowed_by

    GAME_CLASS ||--o{ CLASS_SPELL : allows
    SPELL ||--o{ CLASS_SPELL : allowed_by

    RACE {
        int id PK
        string name UK
        text description
        string image
    }

    BACKGROUND {
        int id PK
        string name UK
        text description
        string image
    }

    GAME_CLASS {
        int id PK
        string name UK
        text description
        string image
    }

    WEAPON {
        int id PK
        string name UK
        text description
    }

    SPELL {
        int id PK
        string name UK
        text description
        enum category
    }

    ITEM {
        int id PK
        string name UK
        text description
        enum type
    }

    RACE_CLASS {
        int id PK
        int race_id FK
        int game_class_id FK
    }

    BACKGROUND_CLASS {
        int id PK
        int background_id FK
        int game_class_id FK
    }

    RACE_WEAPON {
        int id PK
        int race_id FK
        int weapon_id FK
    }

    CLASS_WEAPON {
        int id PK
        int game_class_id FK
        int weapon_id FK
    }

    RACE_SPELL {
        int id PK
        int race_id FK
        int spell_id FK
    }

    CLASS_SPELL {
        int id PK
        int game_class_id FK
        int spell_id FK
    }
```

### 6. Statistiques et bonus

Le modèle contient également un système de statistiques organisé en familles.

| Entité | Champs |
|---|---|
| `StatFamily` | `id`, `name` |
| `Stat` | `id`, `name`, `family` |
| `RaceStatBonus` | `id`, `race`, `stat`, `bonus` |
| `BackgroundStatBonus` | `id`, `background`, `stat`, `bonus` |
| `ClassStatBonus` | `id`, `gameClass`, `stat`, `bonus` |

Les bonus de race, de passé et de classe sont conservés séparément.

La formule de calcul prévue est :

`stat_finale = stat_base + bonus_race + bonus_background + bonus_classe`

Les valeurs des bonus seront définies avec l'équipe lore.

### 7. Remarques

- Les compatibilités sont représentées par des tables d'association.
- Les valeurs des compatibilités seront renseignées ultérieurement avec l'équipe lore.
- Les descriptions et les illustrations pourront être complétées progressivement.
- Le modèle est conçu pour permettre l'ajout de contenu sans modifier la structure générale des entités.


## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
