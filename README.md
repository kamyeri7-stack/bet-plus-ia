# Bet+IA (PWA + API temps réel)

## Configuration de la clé API (Matchs actualisés du jour)
1. Créez un compte gratuit sur [API-Sports / API-Football](https://www.api-football.com/) pour obtenir votre clé API.
2. Sur **Vercel** (ou Render / hébergeur Node.js), allez dans **Settings > Environment Variables**.
3. Ajoutez la variable d'environnement :
   - Nom : `API_SPORTS_KEY`
   - Valeur : *votre clé API*
4. Redéployez le projet. L'endpoint `/api/matches` récupérera automatiquement les matchs du jour filtrés en interne (score >= 70%). En cas d'absence de clé ou de quota atteint, les données de secours locales sont utilisées.

## Déploiement sur Vercel & PWABuilder
1. Importez ce dossier sur **GitHub**, puis connectez le dépôt à **Vercel**.
2. Copiez l'URL HTTPS générée par Vercel dans [PWABuilder.com](https://www.pwabuilder.com/) pour générer l'APK/AAB Android.

## Accès Administrateur
- E-mail : `olloblaise@gmail.com`
- Mot de passe : `Blaise05`
