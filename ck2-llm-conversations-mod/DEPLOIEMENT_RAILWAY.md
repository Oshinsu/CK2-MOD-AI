# Guide de Déploiement sur Railway

Guide étape par étape pour déployer le backend CK2 LLM Conversations sur Railway.app

## 📋 Prérequis

- Un compte Railway (gratuit : [railway.app](https://railway.app))
- Une clé API OpenAI ([platform.openai.com](https://platform.openai.com/api-keys))
- Git installé sur votre machine
- Node.js 18+ (pour test local optionnel)

---

## 🚀 Méthode 1 : CLI Railway (Recommandée)

### Étape 1 : Installation de Railway CLI

```bash
# macOS/Linux
npm install -g @railway/cli

# Windows
npm install -g @railway/cli
```

### Étape 2 : Connexion à Railway

```bash
railway login
```

Cela ouvrira votre navigateur pour l'authentification.

### Étape 3 : Création du Projet

```bash
# Naviguez dans le dossier backend
cd ck2-llm-conversations-mod/backend

# Initialisez le projet Railway
railway init --name ck2-llm-conversations
```

### Étape 4 : Configuration des Variables d'Environnement

```bash
# Ajoutez votre clé API OpenAI
railway variables set OPENAI_API_KEY=sk-votre_cle_api_ici

# (Optionnel) Configurez le modèle
railway variables set OPENAI_MODEL=gpt-4o-mini

# (Optionnel) Limite de tokens
railway variables set MAX_TOKENS=500

# Vérifiez les variables
railway variables
```

### Étape 5 : Déploiement

```bash
# Déployez le projet
railway up

# Pour voir les logs en temps réel
railway logs
```

### Étape 6 : Obtenir l'URL Publique

```bash
# Créez un domaine public
railway domain

# Affiche l'URL (ex: https://ck2-llm-conversations.up.railway.app)
```

---

## 🌐 Méthode 2 : Interface Web Railway

### Étape 1 : Créer un Projet

1. Connectez-vous à [railway.app](https://railway.app/dashboard)
2. Cliquez sur **"New Project"**
3. Sélectionnez **"Deploy from GitHub repo"**
4. Connectez votre compte GitHub et sélectionnez le repo contenant le mod

### Étape 2 : Configuration du Service

1. Railway détectera automatiquement le `package.json`
2. Le build type sera automatiquement configuré comme "Node"
3. Le start command sera `npm start`

### Étape 3 : Variables d'Environnement

1. Dans le dashboard Railway, cliquez sur votre service
2. Allez dans l'onglet **"Variables"**
3. Cliquez sur **"New Variable"**
4. Ajoutez :
   - `OPENAI_API_KEY` = votre clé API (obligatoire)
   - `OPENAI_MODEL` = `gpt-4o-mini` (recommandé)
   - `MAX_TOKENS` = `500`
   - `NODE_ENV` = `production`

### Étape 4 : Déploiement

1. Railway déploiera automatiquement à chaque push sur la branche principale
2. Ou cliquez sur **"Deploy"** pour forcer un redeploy

### Étape 5 : Domaine Public

1. Dans les **Settings** du service
2. Section **Environment** → **Generate Domain**
3. Railway créera une URL publique (ex: `https://ck2-llm-conversations.up.railway.app`)

---

## 🔧 Méthode 3 : Template Railway (One-Click)

Créez un fichier `railway.template.json` à la racine :

```json
{
  "name": "CK2 LLM Conversations",
  "description": "Backend API pour dialogues IA dans Crusader Kings 2",
  "variables": {
    "OPENAI_API_KEY": {
      "description": "Votre clé API OpenAI",
      "required": true
    },
    "OPENAI_MODEL": {
      "description": "Modèle OpenAI (gpt-4o-mini recommandé)",
      "defaultValue": "gpt-4o-mini",
      "required": false
    },
    "MAX_TOKENS": {
      "description": "Tokens maximum par réponse",
      "defaultValue": "500",
      "required": false
    }
  },
  "steps": [
    {
      "name": "Backend API",
      "path": "backend/",
      "type": "node"
    }
  ]
}
```

Puis partagez le lien :
```
https://railway.app/template/[votre-template-id]
```

---

## ✅ Vérification du Déploiement

### Test de l'API

```bash
# Remplacez par votre URL Railway
URL=https://votre-app.up.railway.app

# Health check
curl $URL/health

# Test de génération
curl -X POST $URL/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "character": {
      "name": "Test Character",
      "traits": ["ambitious", "cruel"],
      "tier": "duke",
      "culture": "norman",
      "religion": "catholic"
    },
    "intent": "greet"
  }'
```

### Logs et Monitoring

```bash
# Voir les logs
railway logs

# Logs en temps réel
railway logs --follow

# Status du service
railway status
```

---

## 💰 Configuration des Limites (Free Tier)

Railway offre **$5 de crédits gratuits** par mois :

| Usage | Estimation |
|-------|------------|
| 500 conversations | ~$1.00 |
| 1000 conversations | ~$2.00 |
| 2500 conversations | ~$5.00 (limite gratuite) |

### Optimisations pour rester gratuit

1. **Utilisez GPT-4o mini** (6x moins cher que GPT-4o)
2. **Limitez MAX_TOKENS à 300-400**
3. **Activez le rate limiting** (déjà configuré)
4. **Cachez les réponses fréquentes** (feature future)

---

## 🔒 Sécurité

### Bonnes Pratiques

1. **Ne committez jamais `.env`**
2. **Utilisez des variables Railway** pour les secrets
3. **Activez le rate limiting** (100 req/15min par défaut)
4. **Surveillez les logs** pour détecter les abus

### Variables à Protéger

| Variable | Importance |
|----------|------------|
| `OPENAI_API_KEY` | 🔴 Critique - Ne jamais exposer |
| `NODE_ENV` | 🟡 Modérée |
| Autres | 🟢 Faible |

---

## 🛠️ Dépannage Railway

### Build échoue

```bash
# Vérifier les logs de build
railway logs --deployment

# Forcer un rebuild propre
railway up --clean
```

### Application ne démarre pas

```bash
# Vérifier que PORT est bien défini (Railway le fait automatiquement)
railway variables

# Vérifier la santé
railway status
```

### "Application error" sur l'URL

1. Vérifiez les logs : `railway logs`
2. Vérifiez la variable `OPENAI_API_KEY`
3. Assurez-vous que le serveur écoute sur `process.env.PORT`

### Latence élevée

1. Vérifiez la région du service (Settings → Region)
2. Utilisez la région la plus proche de vos joueurs
3. Options : US West, US East, EU West, EU Central, Asia

---

## 📊 Monitoring et Alertes

### Dashboard Railway

Accédez à [railway.app/dashboard](https://railway.app/dashboard) pour voir :
- Utilisation des ressources
- Nombre de requêtes
- Logs en temps réel
- Déploiements

### Alertes Recommandées

Configurez des alertes pour :
- CPU > 80%
- Memory > 80%
- Erreurs HTTP 5xx > 5%

---

## 🔄 Mise à Jour du Backend

```bash
# Modifiez le code dans backend/
# Puis :
railway up

# Ou avec git push (si connecté à GitHub)
git add .
git commit -m "Mise à jour backend"
git push origin main
```

---

## 🗑️ Suppression du Projet

```bash
# CLI
railway down

# Ou via le dashboard :
# Project → Settings → Delete Project
```

---

## 📞 Support

Si vous rencontrez des problèmes :

1. **Logs Railway** : `railway logs`
2. **Documentation Railway** : [docs.railway.app](https://docs.railway.app)
3. **Community Discord** : [discord.gg/railway](https://discord.gg/railway)
4. **Issues GitHub** : Ouvrez une issue sur le repo

---

## ✨ Tips & Tricks

### Redémarrage automatique

Railway redémarre automatiquement le service si :
- Crash de l'application
- Health check échoue
- Déploiement d'une nouvelle version

### Scale horizontal (payant)

Pour gérer plus de trafic :
```bash
railway scale --replicas 2
```

### Custom Domain (payant)

Dans Settings → Domains → Custom Domain
Ajoutez votre propre domaine (ex: `api.mon-mod-ck2.com`)

---

**Votre backend CK2 LLM Conversations est maintenant en ligne !** 🎉

URL typique : `https://ck2-llm-conversations.up.railway.app`

Prochaine étape : Configurez cette URL dans votre mod CK2 pour les appels API.
