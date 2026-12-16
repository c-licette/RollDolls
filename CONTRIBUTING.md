# Contribuer à RollDolls

## Le cycle d'un ticket

1. **Choisir** un ticket dans la colonne « Prêt » du board, se l'assigner et le passer dans « En cours ». Un seul ticket en cours par personne.
2. **Créer la branche depuis l'issue** : dans l'issue, Development → Create a branch. Puis en local :
   ```bash
   git fetch origin
   git switch <nom-de-la-branche>
   ```
3. **Coder**, en faisant des petits commits.
4. **Avant de pousser**, vérifier que tout passe :
   ```bash
   npm run format
   npm run lint
   npm test
   npm run build
   ```
5. **Ouvrir la PR** : remplir le modèle, mettre `Closes #<numéro>` dans la description, demander une relecture à l'autre dev, passer le ticket dans « En revue ».
6. **Fusionner** une fois la CI verte et la PR approuvée. Supprimer la branche, puis :
   ```bash
   git switch main
   git pull
   ```

## Messages de commit

Format [Conventional Commits](https://www.conventionalcommits.org/fr/) : `type(portée): description`

| Type       | Usage                                                   |
| ---------- | ------------------------------------------------------- |
| `feat`     | Nouvelle fonctionnalité                                 |
| `fix`      | Correction de bug                                       |
| `chore`    | Outillage, dépendances, configuration                   |
| `ci`       | Workflow GitHub Actions                                 |
| `style`    | Formatage, sans changement de comportement              |
| `refactor` | Réorganisation du code, sans changement de comportement |
| `test`     | Ajout ou modification de tests                          |
| `docs`     | Documentation                                           |

Portées : `api`, `web`, `shared`, ou rien si ça touche tout le repo.
Exemples : `feat(web): étape Race de l'assistant`, `fix(api): 409 si l'e-mail existe déjà`.

## Relire une PR

- Le code fait ce que demandent les critères d'acceptation du ticket
- Le code est compréhensible : noms clairs, pas de code mort
- Il y a des tests pour la logique (services, store, calculs)
- Pour le front : tester soi-même dans le navigateur
- Commenter avec bienveillance, poser des questions plutôt qu'affirmer

## Definition of Done

- [ ] Tous les critères d'acceptation sont vérifiés
- [ ] La CI passe
- [ ] Des tests sont ajoutés pour la logique
- [ ] La PR est relue et approuvée
- [ ] Testé à la main dans le navigateur (tickets front)

## À ne jamais faire

- Pousser directement sur `main` (c'est bloqué de toute façon)
- Commiter un fichier `.env` ou un secret
- Lancer `npm audit fix --force` sans en parler à l'autre
