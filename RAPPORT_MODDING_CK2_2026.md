# Rapport Exhaustif : Bonnes Pratiques de Modding Crusader Kings 2
## State of the Art - Février 2026

---

## Table des Matières
1. [Introduction et Contexte](#1-introduction-et-contexte)
2. [Architecture du Moteur Clausewitz](#2-architecture-du-moteur-clausewitz)
3. [Structure et Organisation d'un Mod](#3-structure-et-organisation-dun-mod)
4. [Optimisation des Performances](#4-optimisation-des-performances)
5. [Scripting Avancé](#5-scripting-avancé)
6. [Systèmes de Jeu Modifiables](#6-systèmes-de-jeu-modifiables)
7. [Outils et Utilitaires](#7-outils-et-utilitaires)
8. [Localisation et Internationalisation](#8-localisation-et-internationalisation)
9. [Tests et Debugging](#9-tests-et-debugging)
10. [Ressources Communautaires](#10-ressources-communautaires)

---

## 1. Introduction et Contexte

### 1.1 État du Jeu en Février 2026

Crusader Kings 2 (CK2), bien que suivi par Crusader Kings 3, reste une plateforme de modding active en 2026 grâce à :
- **Stabilité du moteur** : Le jeu a atteint sa version finale (3.3.5) et est stable
- **Communauté active** : Forums Paradox Plaza et Reddit r/CrusaderKings (508,000 membres)
- **Mods legacy** : Des conversions totales comme AGOT (A Game of Thrones) et Elder Kings continuent d'être maintenues
- **Modèle accessible** : Le système de scripting CK2 reste plus accessible que CK3 pour les débutants

### 1.2 Philosophie de Modding CK2

Le modding CK2 suit une approche **déclarative et événementielle** :
- **Event-driven** : Le monde est modifié via des événements déclenchés
- **Scope-based** : Utilisation de scopes pour cibler des entités
- **Non-destructif** : Les mods fusionnent avec les fichiers vanilla sans les remplacer

---

## 2. Architecture du Moteur Clausewitz

### 2.1 Comprendre les Limitations

Le moteur Clausewitz de CK2 présente des contraintes fondamentales :

| Aspect | Limitation | Impact sur le Modding |
|--------|------------|----------------------|
| **Traitement événementiel** | Vérification de milliers d'événements par cycle | Nécessité d'optimiser les triggers |
| **Scope unique** | Pas de scope multiple simultané | Enchaînement obligatoire via `save_event_target_as` |
| **Encodage** | ANSI/Windows-1252 uniquement | Impossibilité d'utiliser UTF-8 |
| **Parsing** | Syntaxe JSON-like stricte | Erreurs silencieuses possibles |

### 2.2 Cycle de Traitement des Événements

```
┌─────────────────────────────────────────────────────────┐
│              CYCLE DE TRAITEMENT CK2                    │
├─────────────────────────────────────────────────────────┤
│  1. on_actions (journalier, mensuel, annuel)           │
│  2. MTTH events (Mean Time To Happen)                    │
│  3. Vérification des triggers conditions               │
│  4. Exécution des effets (effects/commands)            │
│  5. Mise à jour de l'interface                         │
└─────────────────────────────────────────────────────────┘
```

### 2.3 Types de Valeurs Supportées

| Type | Description | Exemple |
|------|-------------|---------|
| `bool` | Valeur binaire | `yes` / `no` |
| `int` | Entier | `5`, `-10` |
| `float` | Flottant | `0.5`, `1.25` |
| `date` | Date format YYYY.MM.DD | `1066.9.15` |
| `string` | Chaîne de caractères | `"Charlemagne"` |
| `color` | Couleur RGB ou hex | `{ 255 0 0 }` ou `0xff0000` |
| `ID` | Référence d'entité | `norman`, `catholic` |
| `clause` | Structure conditionnelle | `{ condition = yes }` |

---

## 3. Structure et Organisation d'un Mod

### 3.1 Arborescence Standard (Best Practice 2026)

```
mon_mod/
├── mon_mod.mod                 # Fichier de configuration
├── common/                     # Mécaniques de jeu
│   ├── artifacts/
│   ├── buildings/
│   ├── cultures/
│   ├── governments/
│   ├── laws/
│   ├── modifiers/
│   ├── religions/
│   ├── scripted_effects/
│   ├── scripted_triggers/
│   ├── traits/
│   └── ...
├── decisions/                  # Décisions personnalisées
│   └── *.txt
├── events/                     # Événements
│   └── *.txt
├── gfx/                        # Graphismes
│   ├── characters/
│   ├── coats_of_arms/
│   ├── event_pictures/
│   ├── interface/
│   └── ...
├── history/                    # Données historiques
│   ├── characters/
│   ├── titles/
│   └── wars/
├── interface/                  # UI/UX
│   ├── *.gfx
│   ├── *.gui
│   └── *.dds
├── localisation/               # Traductions
│   ├── english/
│   ├── french/
│   └── ...
└── music/                      # Musique (optionnel)
    └── *.ogg
```

### 3.2 Fichier .mod - Configuration Essentielle

```
name = "Nom de mon Mod"
path = "mod/mon_mod"
user_dir = "mon_mod"           # Pour sauvegardes séparées
replace_path = "history/titles" # Remplacer dossiers vanilla (optionnel)
dependencies = {               # Dépendances (Steam Workshop)
    "other_mod_id"
}
tags = {                       # Tags pour classification
    "Gameplay"
    "Balance"
}
picture = "thumbnail.jpg"      # Miniature Steam Workshop
supported_checksum = "ABCDEF"  # Checksum compatible
```

### 3.3 Conventions de Nommage

**Obligatoires pour la compatibilité cross-platform :**

| Élément | Convention | Exemple |
|---------|------------|---------|
| Dossiers | minuscules uniquement | `common/`, `events/` |
| Fichiers | snake_case | `00_scripted_triggers.txt` |
| IDs | snake_case descriptif | `is_valid_heir`, `add_prestige_small` |
| Prefixes | Numériques pour ordre | `00_`, `01_`, `ZZ_` |

**Ordre de Chargement par Dossier :**
- `00_` : Priorité maximale (chargé en premier)
- `01_` à `99_` : Ordre croissant
- `ZZ_` : Priorité minimale (chargé en dernier)

---

## 4. Optimisation des Performances

### 4.1 Principes Fondamentaux (Officiels Paradox)

D'après les Developer Diaries de Meneth (programmeur CK2) :

#### Règle d'Or : Utiliser `on_actions` plutôt que MTTH

**À ÉVITER (coûteux) :**
```
# Mauvais exemple - MTTH long
character_event = {
    id = mon_mod.1
    mean_time_to_happen = {
        months = 60
    }
    trigger = {
        # conditions
    }
    ...
}
```

**À PRÉFÉRER (optimisé) :**
```
# Dans common/on_actions/00_on_actions.txt
on_yearly_pulse = {
    events = {
        mon_mod.1
    }
    random_events = {
        100 = mon_mod.2
        200 = mon_mod.3
        500 = 0  # 50% de chance de rien
    }
}

# Événement déclenché
character_event = {
    id = mon_mod.1
    is_triggered_only = yes
    hide_window = yes  # Pour events purement scriptés
    trigger = {
        # conditions ici
    }
    ...
}
```

### 4.2 Types de Pulse Recommandés

| Pulse | Fréquence | Usage |
|-------|-----------|-------|
| `on_startup` | Une fois | Initialisation du monde |
| `on_new_year` | Annuel | Événements annuels |
| `on_five_year_pulse` | 5 ans | Événements rares |
| `on_decade_pulse` | 10 ans | Événements très rares |
| `on_major_pulse` | Variable | Flavor events |

### 4.3 Optimisation des Triggers

#### Hiérarchie de Coût des Conditions

```
┌──────────────────────────────────────────────────────┐
│   ORDRE D'ÉVALUATION (du moins au plus coûteux)      │
├──────────────────────────────────────────────────────┤
│  1. Variables numériques simples (wealth, prestige)    │
│  2. Flags (has_character_flag, has_global_flag)      │
│  3. Traits (trait = brave)                           │
│  4. Relations (is_friend, is_rival)                  │
│  5. Calculs complexes (calc_true_if, any_*)        │
│  6. Sub-triggers scriptés complexes                  │
└──────────────────────────────────────────────────────┘
```

**Best Practice :** Placer les conditions les plus légères en premier :

```
trigger = {
    # 1. Vérification légère d'abord
    age = 16
    is_adult = yes
    
    # 2. Flags
    has_character_flag = mon_mod_eligible
    
    # 3. Relations (plus coûteux)
    any_friend = {
        trait = charitable
    }
}
```

### 4.4 Limitation des Portées (Scopes)

**Anti-pattern (éviter) :**
```
# Évitez les scopes imbriqués profonds
any_vassal = {
    any_courtier = {
        any_dynasty_member = {
            # 3 niveaux = très coûteux
        }
    }
}
```

**Pattern recommandé :**
```
# Utiliser save_event_target_as pour casser les chaînes
any_vassal = {
    limit = {
        has_trait = ambitious
    }
    save_event_target_as = ambitious_vassal
}

# Puis réutiliser
character_event = {
    id = mon_mod.1
    
    immediate = {
        event_target:ambitious_vassal = {
            # Traitement direct
        }
    }
}
```

### 4.5 Optimisation des Événements à Grande Échelle

**Événements "Job Actions" (MEIOU and Taxes pattern) :**

```
# Au lieu de vérifier tous les personnages chaque mois
# Utilisez des mécanismes ciblés

on_monthly_pulse = {
    events = {
        mon_mod_job_actions
    }
}

character_event = {
    id = mon_mod_job_actions
    is_triggered_only = yes
    hide_window = yes
    
    trigger = {
        # Uniquement les personnages importants
        OR = {
            is_ruler = yes
            is_councillor = yes
            is_heir = yes
        }
    }
    
    immediate = {
        # Traitement limité
        if = {
            limit = {
                has_job_title = spymaster
            }
            # Actions d'espionnage
        }
    }
}
```

---

## 5. Scripting Avancé

### 5.1 Opérateurs Booléens (Patch 2.8+)

```
# AND (implicite)
trigger = {
    age = 16
    is_adult = yes
    # Équivalent à AND = { age = 16 is_adult = yes }
}

# OR explicite
OR = {
    culture = norman
    culture = saxon
}

# NOT / NOR
NOT = { trait = on_hajj }

NOR = {
    trait = seducer
    trait = seductress
}
# Équivalent à : NOT = { OR = { ... } }

# NAND
NAND = {
    culture = norman
    religion = catholic
}
# Équivalent à : OR = { NOT = { culture = norman } NOT = { religion = catholic } }

# calc_true_if (patch 2.8+)
calc_true_if = {
    amount >= 3
    culture = swedish
    religion = catholic
    is_female = no
    age >= 50
}
# Renvoie vrai si au moins 3 conditions sont vraies
```

### 5.2 Opérateurs Numériques (Patch 2.8+)

| Opérateur | Signification | Pré-2.8 | Notes |
|-----------|---------------|---------|-------|
| `=` | Supérieur ou égal | `ai_greed = 5` | Attention : c'est `>=`, pas `==` |
| `<` | Inférieur strict | `NOT = { ai_greed = 5 }` | |
| `>` | Supérieur strict | `ai_greed = 6` | |
| `<=` | Inférieur ou égal | `NOT = { ai_greed = 6 }` | |
| `>=` | Supérieur ou égal | `ai_greed = 5` | Identique à `=` mais plus clair |
| `==` | Égalité exacte | Complexe | Patch 2.8+ uniquement |

**Exemple d'utilisation :**
```
trigger = {
    # Supérieur strict (plus de 1000 pièces d'or)
    wealth > 1000
    
    # Égalité exacte
    num_of_count_titles == 3
    
    # Comparaison flottante précise
    scaled_wealth >= 5.5
}
```

### 5.3 Structures de Contrôle (Patch 2.8+)

#### If / Else_if / Else

```
character_event = {
    id = mon_mod.1
    
    option = {
        name = "EVTOPT_A"
        
        if = {
            limit = {
                trait = ambitious
                age < 30
            }
            # Jeune ambitieux
            add_trait = stressed
        }
        else_if = {
            limit = {
                trait = ambitious
                age >= 30
            }
            # Ambitieux mûr
            add_prestige = 100
        }
        else = {
            # Tous les autres
            add_piety = 50
        }
    }
}
```

**Compatibilité pre-2.8 :**
```
# Pour compatibilité anciennes versions
if = {
    limit = { trait = ambitious }
    # Code
}
if = {
    limit = { NOT = { trait = ambitious } }
    # Code alternatif
}
```

### 5.4 Scripted Triggers (Réutilisabilité)

**Fichier :** `common/scripted_triggers/00_mon_mod_triggers.txt`

```
# Définition
can_be_knight = {
    age = 16
    is_adult = yes
    NOT = { trait = incapable }
    OR = {
        trait = brave
        trait = skilled_warrior
        martial >= 12
    }
}

# Utilisation
trigger = {
    can_be_knight = yes
}
```

**Hiérarchie des triggers prédéfinis CK2 :**

| Catégorie | Exemples |
|-----------|----------|
| Traits de personnalité | `is_benevolent`, `is_evil`, `is_pious` |
| Santé/Congénital | `is_diseased`, `is_disabled`, `is_fertile` |
| Compétences | `high_diplomacy`, `high_martial`, `high_stewardship` |
| Relations | `is_close_relative`, `is_vassal_or_below` |

**Convention de nommage :**
- `has_` : Vérifie la présence d'un trait
- `is_` : Vérifie le trait en excluant les traits opposés

### 5.5 Scripted Effects (Macros)

**Fichier :** `common/scripted_effects/00_mon_mod_effects.txt`

```
# Définition d'une macro
make_honorable_knight = {
    add_trait = honorable
    add_trait = skilled_warrior
    
    if = {
        limit = { NOT = { martial >= 10 } }
        change_martial = 2
    }
    
    prestige = 50
}

# Avec paramètres (limité CK2)
give_title_reward = {
    add_weak_claim = PREV
    opinion = { who = FROM modifier = grateful }
}

# Utilisation
effect = {
    make_honorable_knight = yes
}
```

### 5.6 Scopes et Changements de Portée

**Scopes de base disponibles :**

| Scope | Description | Utilisation |
|-------|-------------|-------------|
| `ROOT` | Entité principale de l'événement | Implicite |
| `FROM` | Déclencheur de l'événement | Contexte de l'action |
| `FROMFROM` | Déclencheur du déclencheur | Chaîne étendue |
| `PREV` | Scope précédent | Navigation arrière |
| `PREVPREV` | 2 scopes en arrière | Navigation profonde |
| `THIS` | Scope actuel | Référence explicite |
| `OWNER` | Propriétaire (province) | Titulaire du titre |
| `CONTROLLER` | Contrôleur militaire | Occupant |
| `CAPITAL` | Capitale | Province capitale |

**Pattern de navigation :**
```
# ROOT = personnage recevant l'événement
# FROM = personnage ayant déclenché

character_event = {
    trigger = {
        FROM = {
            is_married = ROOT  # FROM est marié à ROOT
        }
    }
    
    immediate = {
        # Sauvegarde pour réutilisation
        save_event_target_as = my_spouse
    }
}

# Plus tard
any_realm_province = {
    owner = {
        event_target:my_spouse = {
            # Actions sur l'époux sauvegardé
        }
    }
}
```

---

## 6. Systèmes de Jeu Modifiables

### 6.1 Religion Modding

**Fichier :** `common/religions/00_religions.txt`

```
catholic = {
    # Groupe de religions
    graphically_culture_group = latin
    
    # Mécaniques
    playable = yes
    ai_convert_other = yes
    
    # Religions dans le groupe
    color = { 0.8 0.8 0.6 }
    
    catholic = {
        # La religion elle-même
        graphical_culture = westerngfx
        icon = 1
        heresy = yes  # Peut devenir hérésie
        
        # Chef religieux
        papacy = yes
        investiture = yes
        can_excommunicate = yes
        can_grant_invasion_cb = yes
        
        # Mécaniques de croisade
        crusade_name = CRUSADE
        scripture_name = BIBLE
        
        # Localisation requise
        # common/religions/ + localisation
    }
    
    # Hérésies
    cathar = {
        graphical_culture = westerngfx
        icon = 2
        heresy = yes
        parent = catholic
        
        # Mécaniques différentes
        female_temple_holders = yes
        
        color = { 0.4 0.4 0.2 }
    }
}
```

### 6.2 Government Modding

**Fichier :** `common/governments/00_governments.txt`

```
feudal_government = {
    preferred_holdings = { CASTLE }
    allowed_holdings = { CASTLE CITY TEMPLE FORT TRADE_POST }
    allowed_holdings_culture = { CASTLE }
    allowed_holdings_religion = { TEMPLE }
    
    # Mécaniques de jeu
    free_revoke_on_governments_religion = { tribal_government }
    
    # IA
    ai = {
        # Paramètres de construction
        castle = 400
        temple = 50
        
        # Comportement militaire
        military = 1.5
        
        # Revenus
        feudal_tax = 1
        city_tax = 0.5
        temple_tax = 0.5
        
        # Focus de construction
        castle_vassal_max = 7
        city_vassal_max = 2
        temple_vassal_max = 2
    }
    
    # Limitations
    can_build_tribal = no
    can_build_castle = yes
    can_build_city = yes
    can_build_temple = yes
    
    # Succession
    succession = {
        succession_law = feudal_elective
        female_succession = yes
    }
}
```

### 6.3 Artifact Modding (Patch 2.7+)

**Fichier :** `common/artifacts/00_artifacts.txt`

```
sword_of_heroes = {
    # Slots disponibles : weapon, ceremonial_weapon, 
    # armor, regalia, crown, helmet, 
    # necklace, ring, bracelet
    slot = weapon
    
    # Qualité (entier)
    quality = 4
    
    # Flags pour conditions
    flags = {
        combat_weapon
        two_handed
        combat_weapon_nonpersonal
        cannot_gift_to_ai
    }
    
    # Modificateurs actifs quand équipé
    active = {
        martial = 2
        combat_rating = 10
        monthly_prestige = 0.5
        morale_defence = 0.1
    }
    
    # Description localisée
    desc = sword_of_heroes_desc
    
    # Image
    picture = "GFX_sword_of_heroes"
}
```

### 6.4 Building Modding

**Fichier :** `common/buildings/00_buildings.txt`

```
castle = {
    ca_wall_1 = {
        desc = ca_wall_1_desc
        
        trigger = { TECH_FORTIFICATIONS_CONSTRUCTION = 0 }
        
        # Coût
        gold_cost = 50
        build_time = 365
        
        # Levées militaires
        levy_size = 0.05
        garrison_size = 0.10
        
        # Fortification
        fort_level = 0.5
        
        # Modifications de taxe
        tax_income = -0.05
        
        # Tech requise
        prerequisites = { ca_keep_1 }
        
        # AI
        ai_creation_factor = 100
        
        # Graphisme
        pict = "GFX_wall_icon"
    }
}
```

---

## 7. Outils et Utilitaires

### 7.1 Outils Essentiels (2026)

| Outil | Description | Lien | Statut |
|-------|-------------|------|--------|
| **CWTools** | Parseur, éditeur, validateur de scripts CK2 | github.com/cwtools/cwtools | Actif (119★) |
| **ck2utils** | Collection d'utilitaires Python/C++ | github.com/zijistark/ck2utils | Màj Sept 2024 |
| **CK2Editor** | Éditeur graphique de sauvegardes | github.com/yuo123/CK2Editor | Stable |
| **CK2CodeCleaner** | Nettoyeur de code CK2 | github.com/IhateTrains/CK2CodeCleaner | Stable |
| **ck2suite** | Suite d'outils modding | github.com/krateng/ck2suite | Legacy |

### 7.2 CWTools - L'Outil Indispensable

**Fonctionnalités :**
- Validation syntaxique en temps réel
- Autocomplétion des scopes
- Détection d'erreurs de localisation
- Support CK2, CK3, EU4, HOI4, Stellaris
- Extension VSCode disponible

**Installation VSCode :**
```bash
# Extension CWTools pour syntax highlighting
# et validation Paradox script
```

### 7.3 Éditeurs Recommandés

| Éditeur | Raison | Configuration |
|---------|--------|---------------|
| **VSCode** + CWTools | Validation syntaxique | Extension CWTools |
| **Notepad++** | Légèreté, encodage ANSI | Format Windows-1252 |
| **Sublime Text** | Vitesse | Package Paradox Script |
| **Vim/Neovim** | Édition rapide | Plugin ck2.vim |

**⚠️ CRITIQUE :** Ne JAMAIS utiliser Windows Notepad par défaut - il corrompt l'encodage ANSI.

---

## 8. Localisation et Internationalisation

### 8.1 Format CSV CK2

**Structure du fichier :**
```csv
#CODE;ENGLISH;FRENCH;GERMAN;;SPANISH;;;;;;;;;x
mon_mod_intro;Welcome to My Mod!;Bienvenue dans mon mod!;Willkommen in meinem Mod!;;¡Bienvenido a mi mod!;;;;;;;;;x
mon_mod_event_desc;This is an event description.;Ceci est une description d'événement.;Dies ist eine Ereignisbeschreibung.;;;;;;;;;;;x
mon_mod_option_a;Accept;Accepter;Annehmen;;;;;;;;;;;x
```

**Conventions :**
- Séparateur : Point-virgule `;` (pas de virgule !)
- Encodage : **ANSI/Windows-1252** (CRITIQUE)
- Extension : `.csv`
- Dossier : `localisation/` (pas `localization` - orthographe britannique)
- 10 champs de langue + `x` final obligatoire

### 8.2 Keys de Localisation

**Préfixes recommandés :**
```
mon_mod_          # Général
mon_mod_evt_      # Événements
mon_mod_dec_      # Décisions
mon_mod_trait_    # Traits
mon_mod_opinion_  # Modificateurs d'opinion
mon_mod_artifact_ # Artifacts
```

### 8.3 Variables Dynamiques

```
# Dans le script
tooltip = "mon_mod_tooltip"

# Dans la localisation
mon_mod_tooltip;You have [Root.GetTitledFirstName] as your liege.;Vous avez [Root.GetTitledFirstName] comme suzerain.;;;;;;;;;x

# Commandes disponibles
[Root.GetTitledFirstName]
[Root.GetFirstName]
[Root.GetHerHim]
[Root.GetSheHe]
[Root.GetAge]
[This.GetCults]
[From.GetReligion]
```

---

## 9. Tests et Debugging

### 9.1 Logs CK2

**Emplacement :**
```
Documents/Paradox Interactive/Crusader Kings II/logs/
├── error.log       # Erreurs critiques
├── game.log        # Journal de jeu
├── setup.log       # Initialisation
└── ...
```

**Niveaux d'erreur :**
- `[error]` : Critique - mod ne fonctionnera pas
- `[warning]` : Problème potentiel
- `[notice]` : Information

### 9.2 Checksums et Compatibilité

**Système de checksum CK2 :**
- La checksum change si des fichiers gameplay sont modifiés
- `localisation/` ne change PAS la checksum
- `gfx/` ne change PAS la checksum
- `common/`, `events/`, `decisions/` changent la checksum

**Debug mode :**
```
# Dans le launcher CK2 ou Steam
-debug_mode

# Active :
# - Console en jeu
# - Tooltips détaillés
# - Visualisation des IDs
```

### 9.3 Techniques de Test

**1. Tests Unitaires via Décisions de Debug :**
```
# decisions/debug_decisions.txt
debug_test_my_feature = {
    is_high_prio = yes
    
    potential = {
        ai = no  # Uniquement joueur
    }
    
    allow = {
        always = yes
    }
    
    effect = {
        # Test de votre mécanique
        add_trait = tested_trait
        character_event = { id = mon_mod.test.1 }
    }
}
```

**2. Commandes Console Utiles :**
```
# Voir tous les traits
traits

# Modifier un personnage
event <event_id>
run <file.txt>

# Vérifier les flags
debug_flags

# Informations de débogage
debug_mode
charinfo
```

---

## 10. Ressources Communautaires

### 10.1 Forums et Communautés Actifs

| Plateforme | Lien | Statut | Usage |
|------------|------|--------|-------|
| Paradox Plaza | forum.paradoxplaza.com/forum/forums/crusader-kings-ii-user-modifications.682/ | Actif | Support officiel, mod releases |
| CK2 Plus Forum | forum.paradoxplaza.com/forum/forums/ck2-plus-mod.841/ | Actif | Discussion CK2+ |
| Reddit r/CrusaderKings | reddit.com/r/CrusaderKings/wiki/mods/ | 508k membres | Discussion générale |
| Discord Paradox | discord.gg/paradox | Actif | Support temps réel |

### 10.2 Documentation Officielle

| Ressource | URL | Description |
|-----------|-----|-------------|
| CK2 Wiki - Modding | ck2.paradoxwikis.com/Modding | Documentation complète |
| Creating a mod | ck2.paradoxwikis.com/Creating_a_mod | Tutorial débutant |
| Scripting | ck2.paradoxwikis.com/Scripting | Référence scripting |
| Event modding | ck2.paradoxwikis.com/Event_modding | Guide événements |

### 10.3 Mods de Référence (Source Code)

| Mod | GitHub | Description |
|-----|--------|-------------|
| **CK2Plus** | github.com/ck2plus | Mod d'expansion majeur (796 commits) |
| **Elder Kings** | github.com/jjsfw-jumbi/elder-kings-ck2 | Conversion Elder Scrolls |
| **CleanSlate** | - | Base propre pour modding (31★) |
| **Ancestors** | github.com/KhanMaytok/ancestors | Mod général (140 commits) |
| **Church and State** | github.com/Murdim/church_and_state | Religions non-cléricales |

### 10.4 Guides Avancés

| Guide | Auteur | Contenu |
|-------|--------|---------|
| Optimizing Events & Decisions | Communauté | Techniques d'optimisation |
| Understanding CK2 modding | Communauté | Concepts fondamentaux |
| Flavor modding guide | MEIOU and Taxes | Événements de saveur |
| Official mod optimization tips | Meneth (Paradox) | Conseils officiels performance |

---

## Résumé des Best Practices 2026

### ✅ DO

1. **Utiliser `on_actions` plutôt que MTTH** pour tous les événements récurrents
2. **Optimiser l'ordre des triggers** - conditions légères d'abord
3. **Utiliser des scripted triggers/effects** pour la réutilisabilité
4. **Sauvegarder les scopes** avec `save_event_target_as` pour éviter les chaînes profondes
5. **Encodage ANSI/Windows-1252** pour tous les fichiers texte
6. **Noms en minuscules** pour les dossiers (compatibilité Linux/Mac)
7. **Préfixes numériques** `00_`, `01_` pour contrôler l'ordre de chargement
8. **Tester avec `debug_mode`** et surveiller `error.log`
9. **Documentation CWTools** pour validation syntaxique
10. **Communauté Paradox Plaza** pour support et feedback

### ❌ DON'T

1. **Jamais de MTTH longs** (> 1 an) - utiliser des pulses
2. **Éviter les scopes imbriqués** > 2 niveaux de profondeur
3. **Pas d'UTF-8** - uniquement ANSI/Windows-1252
4. **Ne pas modifier les fichiers vanilla** - utiliser le système de mod
5. **Éviter les noms de fichiers vanilla** pour les nouveaux fichiers
6. **Pas de tests sans `error.log`** vérifié
7. **Ne pas ignorer les warnings** dans les logs

---

## Conclusion

Le modding CK2 en 2026 reste une activité viable et enrichissante, malgré l'âge du jeu. La clé du succès réside dans :

1. **Compréhension profonde du moteur** Clausewitz et de ses limitations
2. **Optimisation systématique** des événements et décisions
3. **Structure modulaire** et bien organisée
4. **Utilisation des outils modernes** comme CWTools
5. **Engagement communautaire** via Paradox Plaza

Le jeu bénéficie d'une base de code stable, d'une documentation complète, et d'une communauté active qui continue de partager connaissances et mods de qualité. Pour les nouveaux moddeurs, CK2 représente une excellente introduction au modding Paradox avant d'éventuellement migrer vers CK3.

---

*Rapport généré le 27 Février 2026*
*Sources : Documentation Paradox, Forums communautaires, GitHub repos, Wiki CK2*
