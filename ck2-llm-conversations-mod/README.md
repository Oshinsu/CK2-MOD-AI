# CK2 LLM Conversations - Système de Dialogue IA

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![CK2](https://img.shields.io/badge/CK2-3.3.5-green)
![License](https://img.shields.io/badge/license-MIT-yellow)

Un mod pour **Crusader Kings 2** permettant de converser avec n'importe quel personnage du jeu via une IA générative (OpenAI GPT-4o mini).

## ✨ Fonctionnalités

- 🗣️ **Dialogues immersifs** : Parlez avec vassaux, conseillers, souverains, époux, amis, rivaux
- 🎭 **Personnalités dynamiques** : L'IA adapte ses réponses selon les traits et la relation
- 💰 **Économique** : Utilise GPT-4o mini (~$0.002 par conversation)
- 🌐 **Hébergement cloud** : Backend prêt pour Railway, Heroku, etc.
- 🎮 **Intégration native** : Décisions et événements CK2 standards

## 🏗️ Architecture

```
┌──────────────────────┐      HTTP/JSON      ┌─────────────────────┐
│   Crusader Kings 2   │  ═══════════════►  │   Backend Railway   │
│    (Mod + Jeu)       │  ◄════════════════   │  Node.js + OpenAI   │
└──────────────────────┘                     └─────────────────────┘
                                                     │
                                                     ▼
                                              ┌──────────────┐
                                              │  OpenAI API  │
                                              │ GPT-4o mini  │
                                              └──────────────┘
```

## 📁 Structure du Projet

```
ck2-llm-conversations-mod/
├── ck2_llm_conversations.mod          # Fichier de configuration mod
├── ck2_llm_conversations/             # Dossier du mod
│   ├── common/
│   │   └── decisions/
│   │       └── llm_conversations.txt  # Décisions de dialogue
│   ├── events/
│   │   └── llm_conversation_events.txt # Événements de conversation
│   └── localisation/
│       └── 00_llm_conversations.csv   # Textes multilingues
└── backend/                             # Backend API
    ├── src/
    │   └── index.js                     # Serveur Express
    ├── package.json
    ├── .env.example                     # Variables d'environnement
    ├── railway.json                     # Config Railway
    └── Procfile
```

## 🚀 Installation

### 1. Installation du Mod CK2

1. Copiez le dossier `ck2_llm_conversations` dans :
   ```
   Documents/Paradox Interactive/Crusader Kings II/mod/
   ```

2. Copiez le fichier `ck2_llm_conversations.mod` dans le même dossier

3. Lancez CK2 et activez le mod dans le lanceur

### 2. Déploiement du Backend (Railway)

#### Option A : CLI Railway (Recommandé)

```bash
# 1. Installer Railway CLI
npm install -g @railway/cli

# 2. Se connecter
railway login

# 3. Créer un projet
cd backend
railway init --name ck2-llm-conversations

# 4. Ajouter les variables d'environnement
railway variables set OPENAI_API_KEY=sk-votre_cle

# 5. Déployer
railway up
```

#### Option B : Interface Web Railway

1. Créez un compte sur [railway.app](https://railway.app)
2. Cliquez sur "New Project" → "Deploy from GitHub repo"
3. Connectez votre repo GitHub contenant le dossier `backend/`
4. Ajoutez la variable d'environnement `OPENAI_API_KEY`
5. Cliquez sur "Deploy"

#### Option C : Heroku

```bash
# 1. Heroku CLI
heroku create ck2-llm-conversations

# 2. Configurer la clé API
heroku config:set OPENAI_API_KEY=sk-votre_cle

# 3. Déployer
git subtree push --prefix backend heroku main
```

### 3. Configuration du Mod

Le mod actuel fonctionne en **mode autonome** (sans backend) avec des réponses générées localement.

Pour activer le vrai backend IA :

1. Déployez votre backend et notez l'URL (ex: `https://ck2-llm-conversations.up.railway.app`)
2. Dans CK2, ouvrez la console (`^` ou `~`)
3. Exécutez : `event llm_conv.100`
4. Sélectionnez "Activate Backend"

> **Note** : La version actuelle utilise une simulation locale. Une mise à jour future intégrera les appels HTTP réels au backend.

## 💰 Coûts OpenAI

| Modèle | Input (1K tokens) | Output (1K tokens) | Coût/Conversation |
|--------|-------------------|--------------------|-------------------|
| **GPT-4o mini** | $0.0006 | $0.0024 | **~$0.002** |
| GPT-4o | $0.005 | $0.015 | ~$0.01 |
| GPT-4 | $0.03 | $0.06 | ~$0.04 |

**Exemples de coûts mensuels avec GPT-4o mini :**

| Usage Journalier | Coût Mensuel |
|------------------|--------------|
| 10 conversations | ~$0.60 |
| 50 conversations | ~$3.00 |
| 100 conversations | ~$6.00 |
| 500 conversations | ~$30.00 |

## 🔧 API Backend

### Endpoints

#### Health Check
```
GET /health
```

Réponse :
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z",
  "version": "1.0.0"
}
```

#### Générer une Réponse
```
POST /api/generate
```

Body :
```json
{
  "character": {
    "name": "Duke William",
    "traits": ["ambitious", "brave", "cruel"],
    "tier": "duke",
    "culture": "norman",
    "religion": "catholic",
    "relations": ["vassal"],
    "age": 35
  },
  "intent": "political_advice",
  "player": {
    "name": "King Henry",
    "tier": "king"
  }
}
```

Réponse :
```json
{
  "success": true,
  "response": "Mon seigneur, votre royaume s'étend mais vos vassaux s'agitent. Mon ambition vous conseille de briser le duc de Normandie avant qu'il ne devienne trop puissant. La cruauté bien placée aujourd'hui épargnera le sang demain.",
  "metadata": {
    "character_name": "Duke William",
    "intent": "political_advice",
    "response_time_ms": 850,
    "tokens_used": 145,
    "estimated_cost_usd": "0.000348",
    "model": "gpt-4o-mini"
  }
}
```

#### Batch (Plusieurs personnages)
```
POST /api/generate-batch
```

Body :
```json
{
  "conversations": [
    {
      "id": "conv_1",
      "character": { "name": "Lord A", "traits": ["kind"], ... },
      "intent": "greet"
    },
    {
      "id": "conv_2",
      "character": { "name": "Lord B", "traits": ["cruel"], ... },
      "intent": "threaten"
    }
  ]
}
```

### Intents Supportés

| Intent | Description |
|--------|-------------|
| `greet` | Salutations et civilités |
| `political_advice` | Conseils politiques et stratégiques |
| `family` | Sujets familiaux et personnels |
| `intrigue` | Conspirations et complots |
| `threaten` | Menaces et intimidation |
| `religious` | Questions de foi et spiritualité |
| `romance` | Flirt et séduction |

## 🎮 Utilisation en Jeu

### 1. Décisions Disponibles

| Décision | Description | Coût |
|----------|-------------|------|
| **Converse with Someone** | Menu principal des conversations | 5 Prestige |
| Talk to Councilor | Parler directement à un conseiller | 5 Prestige |
| Talk to Liege | Parler à votre suzerain | 5 Prestige |
| Talk to Vassal | Parler à un vassal | 5 Prestige |
| Talk to Spouse | Parler à votre époux/se | 5 Prestige |
| Talk to Friend | Parler à un ami | 5 Prestige |
| Talk to Rival | Parler à un rival | 5 Prestige |

### 2. Flux de Conversation

```
1. Choisir la décision → 2. Sélectionner le personnage → 
3. Choisir l'intention → 4. Lire la réponse IA → 
5. Continuer ou terminer
```

### 3. Exemples de Dialogues

**Vassal ambitieux et cruel :**
> *"Mon roi, votre trône vacille sous le poids de votre faiblesse. Permettez-moi de vous conseiller : écrasez vos ennemis avant qu'ils ne vous écrasent. L'ambition récompense ceux qui osent saisir le pouvoir."*

**Épouse charitable et humble :**
> *"Mon cher époux, j'ai prié pour votre santé ce matin. Les pauvres de nos terres souffrent - pourrions-nous ouvrir nos greniers ? L'humilité nous rappelle que nous sommes les gardiens, pas les propriétaires."*

**Rival paranoïaque :**
> *"[Il vous observe avec méfiance] Que voulez-vous ? Mes écoutes m'ont déjà dit que vous complotiez... Ne pensez pas que je ne sais pas. Les murs ont des oreilles, et moi aussi."*

## ⚙️ Configuration Avancée

### Variables d'Environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `OPENAI_API_KEY` | Clé API OpenAI (obligatoire) | - |
| `OPENAI_MODEL` | Modèle OpenAI | `gpt-4o-mini` |
| `MAX_TOKENS` | Tokens max par réponse | `500` |
| `TEMPERATURE` | Créativité (0-2) | `0.8` |
| `PORT` | Port du serveur | `3000` |
| `NODE_ENV` | Environnement | `production` |

### Personnalisation des Prompts

Les prompts système sont définis dans `backend/src/index.js` :

```javascript
const TRAIT_PERSONALITY_MAP = {
  ambitious: "ambitieux et determine a gravir les echelons",
  cruel: "cruel et sadique dans ses methodes",
  // ... ajoutez vos traits personnalisés
};
```

## 🐛 Dépannage

### Le mod n'apparaît pas dans le lanceur
- Vérifiez que le fichier `.mod` est au bon endroit
- Vérifiez l'encodage ANSI (pas UTF-8)
- Redémarrez CK2

### Les décisions ne s'affichent pas
- Vérifiez que vous avez au moins 5 Prestige
- Vérifiez que vous n'êtes pas en prison ou incapable

### Le backend répond "Quota exceeded"
- Vérifiez votre solde OpenAI : https://platform.openai.com/settings/organization/billing/overview
- Passez à GPT-4o mini si vous utilisez un modèle plus cher

### Latence élevée (>2s)
- GPT-4o mini est optimisé pour la vitesse
- Vérifiez la région Railway (Europe/US proche de vous)
- Réduisez `MAX_TOKENS` à 300

## 🗺️ Feuille de Route

- [ ] Intégration HTTP directe CK2 → Backend (requiert DLL/interception mémoire)
- [ ] Interface web de conversation en parallèle du jeu
- [ ] Mémoire des conversations (contexte persistant)
- [ ] Support multi-joueurs synchronisé
- [ ] Voix text-to-speech (ElevenLabs)
- [ ] Cache de réponses pour réduire les coûts

## 🤝 Contribuer

Les contributions sont les bienvenues !

1. Fork le projet
2. Créez une branche (`git checkout -b feature/amelioration`)
3. Commit (`git commit -m 'Ajout de fonctionnalité'`)
4. Push (`git push origin feature/amelioration`)
5. Ouvrez une Pull Request

## 📜 Licence

MIT License - Voir [LICENSE](LICENSE)

## 🙏 Remerciements

- Paradox Interactive pour CK2
- OpenAI pour l'API GPT
- Communauté CK2 modding
- Railway pour l'hébergement cloud

---

**Créé avec ❤️ pour la communauté Crusader Kings 2**

Pour toute question : ouvrez une issue GitHub ou rejoignez-nous sur le [Discord CK2 Modding](https://discord.gg/paradox)
