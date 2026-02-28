/**
 * CK2 LLM Conversations Backend
 * API pour generer des dialogues personnalises avec OpenAI
 * Compatible avec Railway, Heroku, et autres plateformes Node.js
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const winston = require('winston');
const { OpenAI } = require('openai');
const path = require('path');

// Configuration du logger
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});

// Initialisation Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de securite
app.use(helmet({
  contentSecurityPolicy: false, // Desactive pour permettre les requetes du jeu
}));

// CORS - Permettre les requetes du mod CK2
app.use(cors({
  origin: '*', // En production, specifier les domaines exacts
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting pour eviter les abus
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limite chaque IP a 100 requetes par fenetre
  message: {
    error: 'Trop de requetes. Veuillez reessayer plus tard.',
    retryAfter: 900
  }
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10mb' }));

// Initialisation OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Configuration du modele (GPT-4o mini pour minimiser les couts)
const AI_CONFIG = {
  model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  max_tokens: parseInt(process.env.MAX_TOKENS) || 500,
  temperature: parseFloat(process.env.TEMPERATURE) || 0.8,
  top_p: 0.9,
  frequency_penalty: 0.2,
  presence_penalty: 0.3
};

// ============================================
// SYSTEME DE GENERATION DE PERSONNALITES
// ============================================

/**
 * Map des traits vers des descriptions de personnalite
 */
const TRAIT_PERSONALITY_MAP = {
  // Vertus et vices
  ambitious: "ambitieux et determine a gravir les echelons du pouvoir",
  humble: "humble et modeste sur ses accomplissements",
  brave: "courageux au combat et n'hesitant pas a affronter le danger",
  craven: "couard qui prefere eviter les conflits directs",
  cruel: "cruel et sadique dans ses methodes",
  kind: "gentil et compatissant envers autrui",
  deceitful: "trompeur et calculateur, maitre des intrigues",
  honest: "honnete et sincere, valorisant la verite",
  greedy: "avare et obsede par la richesse",
  charitable: "charitable et genereux avec son or",
  wroth: "colerique et prompt a la fureur",
  patient: "patient et maitre de ses emotions",
  proud: "orgueilleux et conscient de son statut",
  lustful: "luxurieux et porte sur les plaisirs charnels",
  chaste: "chaste et vertueux dans sa conduite",
  envious: "envieux et jaloux du succes d'autrui",
  content: "satisfait de sa position actuelle",
  gluttonous: "glouton et amateur des festins",
  temperate: "tempere et maitre de ses appetits",
  slothful: "paresseux et evitant les responsabilites",
  diligent: "assidu et travailleur",
  paranoid: "paranoiaque et mefiant de tous",
  trusting: "confiant et naif dans ses relations",
  cynical: "cynique et sceptique sur la religion",
  zealous: "zele et fervent dans sa foi",
  
  // Traits physiques/mentaux
  genius: "genial et d'une intelligence exceptionnelle",
  quick: "vif d'esprit et astucieux",
  slow: "lent a comprendre les choses",
  imbecile: "simple d'esprit et facile a manipuler",
  strong: "d'une force physique impressionnante",
  weak: "faible de constitution",
  attractive: "d'une beaute remarquable",
  ugly: "d'aspect disgracieux",
  homosexual: "attire par les personnes du meme sexe",
  dwarf: "de petite taille",
  hunchback: "voute mais plein de ressentiment",
  lunatic: "lunatique avec des acces de folie",
  possessed: "possede par des forces demoniaques",
  inbred: "produit d'une lignee consanguine",
};

/**
 * Map des relations vers des contextes conversationnels
 */
const RELATIONSHIP_CONTEXT_MAP = {
  friend: "un ami de confiance avec qui partager ses pensees",
  rival: "un rival dont il faut se mefier constamment",
  lover: "un amant avec qui il partage une intimite secrete",
  spouse: "un conjoint avec qui il partage sa vie et ses secrets",
  vassal: "un vassal qui doit loyaute et obeissance",
  liege: "un suzerain auquel il doit allegiance et service",
  councillor: "un conseiller dont il depend pour les affaires du royaume",
  dynasty: "un membre de sa propre famille et sang",
  claimant: "quelqu'un qui revendique ses titres",
};

/**
 * Map des intentions vers des instructions de dialogue
 */
const INTENT_INSTRUCTIONS = {
  greet: "Le personnage accueille le joueur avec une courtoisie appropriee a son rang et a sa relation. Il peut faire reference a des evenements recents ou a la situation politique actuelle.",
  political_advice: "Le personnage donne des conseils politiques base sur ses traits, son experience, et sa position. Il peut suggerer des alliances, des strategies militaires, ou des manoeuvres diplomatiques.",
  family: "Le personnage parle de sujets familiaux : enfants, heritage, mariages arranges, ou querelles domestiques. Le ton depend de la qualite de la relation conjugale.",
  intrigue: "Le personnage discute de conspirations, complots, ou secrets. Il peut proposer une alliance contre un ennemi commun ou demander de l'aide pour une intrigue.",
  threaten: "Le personnage emet une menace, une intimidation, ou une exigence. La force de la menace depend du pouvoir relatif et des traits (cruel, brave, etc.).",
  religious: "Le personnage parle de foi, de peche, de redemption, ou de questions spirituelles. Le ton est determine par le niveau de zelesse ou de cynisme.",
  romance: "Le personnage fait preuve de seduction, de flirt, ou exprime son affection. Le succes depend des traits (attractif, luxurieux) et de la relation.",
};

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

/**
 * Construit le contexte du personnage pour le prompt
 */
function buildCharacterContext(characterData) {
  const parts = [];
  
  // Informations de base
  if (characterData.name) {
    parts.push(`${characterData.name}`);
  }
  
  if (characterData.tier) {
    const tierNames = {
      count: "comte",
      duke: "duc", 
      king: "roi",
      emperor: "empereur"
    };
    parts.push(`${tierNames[characterData.tier] || characterData.tier}`);
  }
  
  if (characterData.age) {
    parts.push(`age de ${characterData.age} ans`);
  }
  
  if (characterData.culture) {
    parts.push(`de culture ${characterData.culture}`);
  }
  
  if (characterData.religion) {
    parts.push(`pratiquant la religion ${characterData.religion}`);
  }
  
  // Traits de personnalite
  const personalityTraits = [];
  if (characterData.traits) {
    characterData.traits.forEach(trait => {
      if (TRAIT_PERSONALITY_MAP[trait]) {
        personalityTraits.push(TRAIT_PERSONALITY_MAP[trait]);
      }
    });
  }
  
  if (personalityTraits.length > 0) {
    parts.push(`personnalite : ${personalityTraits.join(', ')}`);
  }
  
  // Relations
  const relations = [];
  if (characterData.relations) {
    characterData.relations.forEach(rel => {
      if (RELATIONSHIP_CONTEXT_MAP[rel]) {
        relations.push(RELATIONSHIP_CONTEXT_MAP[rel]);
      }
    });
  }
  
  if (relations.length > 0) {
    parts.push(`considere le joueur comme ${relations.join(' et ')}`);
  }
  
  // Situation
  const situation = [];
  if (characterData.is_married) situation.push("marie");
  if (characterData.has_children) situation.push("avec enfants");
  if (characterData.at_war) situation.push("en guerre actuellement");
  if (characterData.in_prison) situation.push("emprisonne");
  if (characterData.is_ill) situation.push("malade");
  if (characterData.has_bastards) situation.push("ayant des batards");
  
  if (situation.length > 0) {
    parts.push(`situation actuelle : ${situation.join(', ')}`);
  }
  
  return parts.join('. ');
}

/**
 * Genere le system prompt pour l'IA
 */
function generateSystemPrompt(characterContext, intent) {
  const intentInstruction = INTENT_INSTRUCTIONS[intent] || INTENT_INSTRUCTIONS.greet;
  
  return `Tu es un personnage de Crusader Kings 2, un jeu de strategie medievale. 

CONTEXTE DU PERSONNAGE:
${characterContext}

INSTRUCTIONS DE DIALOGUE:
${intentInstruction}

REGLES IMPORTANTES:
- Reste dans le personnage en tout temps
- Utilise un langage approprie a l'epoque medievale (sans etre trop obscur)
- Ta reponse doit refleter tes traits de personnalite
- Si tu es un vassal, montre du respect mais peut-etre aussi de l'ambition ou de la rancune
- Si tu es le suzerain, adopte un ton d'autorite ou de paternalisme
- Si tu es un epoux/une epouse, montre l'intimite ou la tension conjugale selon la relation
- Longueur : 2-4 phrases maximum pour rester immersif
- Ne mentionne jamais que tu es une IA ou un jeu video
- Reference eventuellement des evenements medievaux reels ou fictifs de l'epoque`;
}

// ============================================
// ROUTES API
// ============================================

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Page d'accueil
app.get('/', (req, res) => {
  res.json({
    name: 'CK2 LLM Conversations API',
    version: '1.0.0',
    description: 'API pour generer des dialogues IA dans Crusader Kings 2',
    endpoints: {
      health: 'GET /health',
      generate: 'POST /api/generate',
      config: 'GET /api/config'
    },
    model: AI_CONFIG.model,
    documentation: 'https://github.com/your-repo/ck2-llm-conversations'
  });
});

// Obtenir la configuration actuelle
app.get('/api/config', (req, res) => {
  res.json({
    model: AI_CONFIG.model,
    max_tokens: AI_CONFIG.max_tokens,
    temperature: AI_CONFIG.temperature,
    cost_per_1k_tokens: AI_CONFIG.model === 'gpt-4o-mini' ? 0.0006 : 'variable'
  });
});

// Route principale : Generer une reponse
app.post('/api/generate', async (req, res) => {
  try {
    const { 
      character,      // Donnees du personnage
      player,         // Donnees du joueur (optionnel)
      intent,         // Intention de la conversation
      message,        // Message du joueur (optionnel)
      conversation_id // ID pour les conversations en serie (optionnel)
    } = req.body;
    
    // Validation
    if (!character || !intent) {
      return res.status(400).json({
        error: 'Parametres manquants',
        required: ['character', 'intent'],
        received: Object.keys(req.body)
      });
    }
    
    // Verifier l'intention valide
    if (!INTENT_INSTRUCTIONS[intent]) {
      return res.status(400).json({
        error: 'Intention invalide',
        valid_intents: Object.keys(INTENT_INSTRUCTIONS),
        received: intent
      });
    }
    
    logger.info(`Generation de reponse pour ${character.name || 'personnage'} avec intention ${intent}`);
    
    // Construire le contexte
    const characterContext = buildCharacterContext(character);
    const systemPrompt = generateSystemPrompt(characterContext, intent);
    
    // Construire les messages
    const messages = [
      { role: 'system', content: systemPrompt }
    ];
    
    // Ajouter le message du joueur s'il existe
    if (message) {
      messages.push({ 
        role: 'user', 
        content: `[Le joueur dit : "${message}"]` 
      });
    }
    
    // Appel a l'API OpenAI
    const startTime = Date.now();
    
    const completion = await openai.chat.completions.create({
      model: AI_CONFIG.model,
      messages: messages,
      max_tokens: AI_CONFIG.max_tokens,
      temperature: AI_CONFIG.temperature,
      top_p: AI_CONFIG.top_p,
      frequency_penalty: AI_CONFIG.frequency_penalty,
      presence_penalty: AI_CONFIG.presence_penalty,
    });
    
    const responseTime = Date.now() - startTime;
    
    const aiResponse = completion.choices[0].message.content.trim();
    const tokensUsed = completion.usage.total_tokens;
    
    // Calculer le cout approximatif
    const inputCost = (completion.usage.prompt_tokens / 1000) * 0.0006;  // GPT-4o mini input
    const outputCost = (completion.usage.completion_tokens / 1000) * 0.0024;  // GPT-4o mini output
    const totalCost = inputCost + outputCost;
    
    logger.info(`Reponse generee en ${responseTime}ms, ${tokensUsed} tokens, cout: $${totalCost.toFixed(6)}`);
    
    // Reponse
    res.json({
      success: true,
      response: aiResponse,
      metadata: {
        character_name: character.name,
        intent: intent,
        conversation_id: conversation_id || null,
        response_time_ms: responseTime,
        tokens_used: tokensUsed,
        estimated_cost_usd: totalCost.toFixed(6),
        model: AI_CONFIG.model
      }
    });
    
  } catch (error) {
    logger.error('Erreur lors de la generation:', error);
    
    // Gestion specifique des erreurs OpenAI
    if (error.code === 'insufficient_quota') {
      return res.status(429).json({
        error: 'Quota OpenAI insuffisant',
        message: 'Veuillez verifier votre solde OpenAI',
        code: 'INSUFFICIENT_QUOTA'
      });
    }
    
    if (error.code === 'invalid_api_key') {
      return res.status(401).json({
        error: 'Cle API OpenAI invalide',
        message: 'Verifiez votre cle API dans les variables d\'environnement',
        code: 'INVALID_API_KEY'
      });
    }
    
    res.status(500).json({
      error: 'Erreur serveur',
      message: error.message,
      code: error.code || 'UNKNOWN_ERROR'
    });
  }
});

// Route pour les conversations en masse (batch) - optimisation des couts
app.post('/api/generate-batch', async (req, res) => {
  try {
    const { conversations } = req.body;
    
    if (!Array.isArray(conversations) || conversations.length === 0) {
      return res.status(400).json({
        error: 'Le parametre conversations doit etre un tableau non vide'
      });
    }
    
    if (conversations.length > 10) {
      return res.status(400).json({
        error: 'Maximum 10 conversations par batch'
      });
    }
    
    logger.info(`Traitement batch de ${conversations.length} conversations`);
    
    // Traitement parallele avec Promise.all
    const results = await Promise.all(
      conversations.map(async (conv) => {
        try {
          const characterContext = buildCharacterContext(conv.character);
          const systemPrompt = generateSystemPrompt(characterContext, conv.intent);
          
          const completion = await openai.chat.completions.create({
            model: AI_CONFIG.model,
            messages: [
              { role: 'system', content: systemPrompt },
              ...(conv.message ? [{ role: 'user', content: conv.message }] : [])
            ],
            max_tokens: AI_CONFIG.max_tokens,
            temperature: AI_CONFIG.temperature,
          });
          
          return {
            id: conv.id,
            success: true,
            response: completion.choices[0].message.content.trim(),
            tokens: completion.usage.total_tokens
          };
        } catch (err) {
          return {
            id: conv.id,
            success: false,
            error: err.message
          };
        }
      })
    );
    
    res.json({
      success: true,
      results: results,
      total_conversations: conversations.length,
      successful: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length
    });
    
  } catch (error) {
    logger.error('Erreur batch:', error);
    res.status(500).json({
      error: 'Erreur lors du traitement batch',
      message: error.message
    });
  }
});

// Route pour pre-generer des reponses (cache warming)
app.post('/api/pregenerate', async (req, res) => {
  // Cette route permet de pre-generer des reponses pour des personnages communs
  // et les stocker en cache pour eviter les appels API en temps reel
  res.json({
    message: 'Fonctionnalite de pre-generation en developpement',
    status: 'not_implemented'
  });
});

// ============================================
// GESTION DES ERREURS
// ============================================

// 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Route non trouvee',
    path: req.path,
    method: req.method
  });
});

// Erreurs globales
app.use((err, req, res, next) => {
  logger.error('Erreur non geree:', err);
  res.status(500).json({
    error: 'Erreur serveur interne',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Une erreur est survenue'
  });
});

// ============================================
// DEMARRAGE
// ============================================

app.listen(PORT, () => {
  logger.info(`CK2 LLM Conversations Backend demarre sur le port ${PORT}`);
  logger.info(`Modele utilise: ${AI_CONFIG.model}`);
  logger.info(`Configuration: max_tokens=${AI_CONFIG.max_tokens}, temperature=${AI_CONFIG.temperature}`);
  
  // Verification de la cle API
  if (!process.env.OPENAI_API_KEY) {
    logger.error('ATTENTION: OPENAI_API_KEY non configuree!');
    logger.error('Le service ne fonctionnera pas sans cle API OpenAI.');
  } else {
    logger.info('Cle API OpenAI configuree ✓');
  }
});

module.exports = app; // Pour les tests
