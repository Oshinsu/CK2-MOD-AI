# Crusader Kings II - Rapport SOTA sur les Best Practices de Modding
## Fevrier 2026 - Guide de Reference Complet et Optimise

> **Version:** 1.0 | **Date:** 28 fevrier 2026 | **Jeu:** CK2 v3.3.5.1 (version finale)
> **Sources:** Paradox Wiki, Paradox Forums, Reddit, Steam Workshop, GitHub, Discord, analyse de 15+ mods majeurs

---

## Table des Matieres

1. [Etat du Modding CK2 en 2026](#1-etat-du-modding-ck2-en-2026)
2. [Architecture et Structure d'un Mod](#2-architecture-et-structure-dun-mod)
3. [Encodage et Conventions Critiques](#3-encodage-et-conventions-critiques)
4. [Systeme de Scripting Clausewitz](#4-systeme-de-scripting-clausewitz)
5. [Systeme d'Evenements](#5-systeme-devenements)
6. [Systeme de Decisions](#6-systeme-de-decisions)
7. [Systeme de Scopes](#7-systeme-de-scopes)
8. [Optimisation et Performance](#8-optimisation-et-performance)
9. [Systemes Avances](#9-systemes-avances)
10. [Comportement IA](#10-comportement-ia)
11. [Outils et Workflow](#11-outils-et-workflow)
12. [Patterns des Mods Majeurs](#12-patterns-des-mods-majeurs)
13. [IA/LLM pour le Modding](#13-iallm-pour-le-modding)
14. [Anti-Patterns et Erreurs Courantes](#14-anti-patterns-et-erreurs-courantes)
15. [Checklist du Moddeur](#15-checklist-du-moddeur)
16. [Ressources et Communaute](#16-ressources-et-communaute)

---

## 1. Etat du Modding CK2 en 2026

### 1.1 Version du Jeu

CK2 est **gele a la version 3.3.5.1** depuis septembre 2021. Paradox ne publie plus de mises a jour. C'est un **avantage majeur** pour les moddeurs : les mods ne seront jamais casses par un patch futur.

### 1.2 Communaute Active

La scene de modding CK2 reste **vivante en 2026** :
- **The Immersion Collection v1.18.3.1** - mis a jour le 13 fevrier 2026
- **Anime Kings: Fall of the Stars** - mis a jour le 1er janvier 2026
- **After The End: Arms of Liberty** - sorti en mai 2025
- **Cyber Kings: Solar System** - sorti en avril 2025
- **CK2Plus** sur GitHub - derniere mise a jour novembre 2025
- **2000+ mods** sur Steam Workshop

### 1.3 Plateformes de Distribution

| Plateforme | URL | Notes |
|-----------|-----|-------|
| Steam Workshop | steamcommunity.com | Distribution principale, 2000+ mods |
| Paradox Forums | forum.paradoxplaza.com | Mods trop gros pour Workshop |
| GitHub | github.com | CK2Plus, CleanSlate, AtE, WtWSMS |
| ModDB | moddb.com | Archive historique |
| Nexus Mods | nexusmods.com | Alternative communautaire |
| Skymods | catalogue.smods.ru | Catalogue alternatif |

### 1.4 CK2 vs CK3 : Pourquoi encore modder CK2 ?

| Aspect | CK2 | CK3 |
|--------|-----|-----|
| Stabilite | Version finale gelee | Patchs reguliers (peuvent casser les mods) |
| Systemes moddables | Limites (beaucoup de hardcode) | Presque tout est scriptable |
| Communaute | Mature, stable | Plus active, en croissance |
| Outils | Basiques mais eprouves | IDE dedies (CK3 Mod Ed, CWTools) |
| Base de mods | Enorme catalogue existant | En construction |
| GUI modding | Limite | Scripted widgets (tres flexible) |

---

## 2. Architecture et Structure d'un Mod

### 2.1 Le Fichier `.mod`

```
name = "Mon Mod"
path = "mod/MonMod"
user_dir = "MonMod"
supported_version = "3.3.5"
picture = "mon_mod.jpg"
tags = { "Gameplay" "Events" }
dependencies = { "Autre Mod" }
replace_path = "history/characters"
```

| Champ | Obligatoire | Description |
|-------|------------|-------------|
| `name` | Oui | Nom affiche dans le launcher |
| `path` | Oui | Chemin relatif vers le dossier du mod |
| `user_dir` | Recommande | Dossier separe pour sauvegardes/logs |
| `replace_path` | Non | Remplace ENTIEREMENT un dossier vanilla |
| `dependencies` | Non | Controle d'ordre de chargement (PAS des vrais dependances) |
| `tags` | Non | Categories Steam Workshop |
| `picture` | Non | Image miniature |

**ATTENTION :** Les `dependencies` referencent le champ `name` DANS le fichier `.mod` de l'autre mod, PAS le nom du fichier `.mod`.

### 2.2 Arborescence Complete

```
Documents/Paradox Interactive/Crusader Kings II/
  mod/
    MonMod.mod                          # Descripteur
    MonMod/                             # Dossier de donnees
      common/
        artifacts/                      # Artefacts
        bloodlines/                     # Lignees
        buildings/                      # Batiments
        cb_types/                       # Casus Belli
        cultures/                       # Cultures et groupes culturels
        death/                          # Raisons de deces
        defines.lua                     # Overrides de defines (NDefines.NSection.KEY = value)
        dynasties/                      # Dynasties
        event_modifiers/                # Modificateurs d'evenements
        game_rules/                     # Regles de jeu
        governments/                    # Types de gouvernement
        landed_titles/                  # Hierarchie des titres
        laws/                           # Lois (succession, autorite, etc.)
        minor_titles/                   # Titres mineurs
        nicknames/                      # Surnoms
        objectives/                     # Ambitions, focus, complots, factions
        on_actions/                     # Hooks evenement -> action
        opinion_modifiers/              # Modificateurs d'opinion
        religions/                      # Religions et groupes religieux
        retinue_subunits/               # Retenues culturelles
        scripted_effects/               # Effets reutilisables (DRY)
          00_scripted_effects.txt        # Overrides de base
          monmod_scripted_effects.txt    # Effets specifiques au mod
        scripted_triggers/              # Conditions reutilisables (DRY)
          00_scripted_triggers.txt       # Overrides de base
          monmod_scripted_triggers.txt   # Triggers specifiques au mod
        societies/                      # Societes
        traits/                         # Traits
        triggered_modifiers/            # Modificateurs conditionnels
      decisions/                        # Decisions joueur/IA
      events/                           # Scripts d'evenements
      gfx/
        characters/                     # Portraits
        coat_of_arms/                   # Blasons (TGA, 128x128)
        event_pictures/                 # Images d'evenements
        flags/                          # Drapeaux (TGA, 128x128)
        traits/                         # Icones de traits (DDS, 24x24)
      history/
        characters/                     # Personnages historiques
        diplomacy/                      # Relations diplomatiques
        provinces/                      # Donnees des provinces
        technology/                     # Niveaux technologiques
        titles/                         # Historique des titres
        wars/                           # Guerres historiques
      interface/                        # Fichiers .gui et .gfx
      localisation/                     # Fichiers .csv (NOTE: orthographe britannique !)
      map/                              # Donnees de carte
      music/                            # Musique (.ogg, 44100 Hz)
      sound/                            # Effets sonores
```

### 2.3 Comportement de Chargement

| Scenario | Comportement |
|----------|-------------|
| Pas de `replace_path` | Les fichiers du mod se **fusionnent** avec vanilla. Les fichiers de meme nom ecrasent vanilla. |
| Avec `replace_path` | Le dossier vanilla est **completement ignore**. Seuls les fichiers du mod sont charges. |
| Localisation | **Premier fichier charge gagne** pour les cles dupliquees. Prefixer avec `00_` pour priorite. |
| `.gui` files | **Remplacement au niveau fichier** -- PAS de fusion. Source de conflits frequents. |

---

## 3. Encodage et Conventions Critiques

### 3.1 REGLE D'OR : ANSI (Windows-1252) -- JAMAIS UTF-8

> **C'est l'erreur numero 1 des debutants.** Tous les fichiers CK2 DOIVENT etre en Windows-1252 (ANSI). L'UTF-8 cause des crashes, du texte corrompu, et des evenements qui ne se declenchent pas silencieusement.

Pour la generation programmatique :
- **Python :** `open(filename, 'w', encoding='cp1252')`
- **Node.js :** Utiliser la librairie `iconv-lite`

### 3.2 Conventions de Nommage

| Regle | Pourquoi |
|-------|----------|
| **Tout en minuscules** pour dossiers et fichiers | Sensibilite a la casse sur Linux/macOS |
| Meme nom pour `.mod` et dossier | Organisation claire |
| Extension `.mod` reelle (pas `.mod.txt`) | Windows cache les extensions connues |
| Dossier `localisation` (orthographe britannique) | Nom impose par le moteur |
| Fichiers `.csv` avec delimiteur `;` | Pas des virgules malgre l'extension |

### 3.3 Format de Localisation

```
#CODE;ENGLISH;FRENCH;GERMAN;;SPANISH;;;;;;;;;x
EVTNAME_monmod_1;Mon Evenement;Mon Evenement;Mein Ereignis;;Mi Evento;;;;;;;;;x
EVTDESC_monmod_1;Description...;Description...;Beschreibung...;;Descripcion...;;;;;;;;;x
EVTOPTA_monmod_1;Accepter;Accepter;Akzeptieren;;Aceptar;;;;;;;;;x
```

**Regles critiques :**
- Delimiteur = point-virgule (`;`)
- Chaque ligne se termine par `;x`
- NE PAS utiliser `replace_path` pour `localisation/`
- Prefixer avec `00_` pour charger avant vanilla

---

## 4. Systeme de Scripting Clausewitz

### 4.1 Syntaxe Fondamentale

```
# Commentaire
cle = valeur                    # Paire cle-valeur
cle = { contenu du bloc }      # Bloc imbrique
cle = yes                      # Booleen vrai
cle = no                       # Booleen faux
@ma_variable = 42              # Variable scriptee (prefixe @)
```

### 4.2 Operateurs Logiques

```
AND = { cond1 cond2 }          # Toutes vraies (implicite dans la plupart des blocs)
OR = { cond1 cond2 }           # Au moins une vraie
NOT = { condition }             # Doit etre fausse
NOR = { cond1 cond2 }          # Aucune vraie
NAND = { cond1 cond2 }         # Pas toutes simultanement vraies

calc_true_if = {               # Au moins N conditions vraies
    amount = 3
    trait = brave
    trait = ambitious
    trait = diligent
    trait = just
}
```

### 4.3 Structures de Controle

```
# Conditions
if = {
    limit = { trait = brave }
    prestige = 100
}
else_if = {
    limit = { trait = craven }
    prestige = -50
}
else = {
    prestige = 10
}

# Boucles
while = {
    limit = { check_variable = { which = compteur value = 1 } }
    change_variable = { which = compteur value = -1 }
}

# Selection aleatoire ponderee
random_list = {
    50 = { add_trait = ambitious }
    30 = { add_trait = content }
    20 = { add_trait = slothful }
}

# Probabilite simple
random = {
    chance = 50                 # 50% de base
    modifier = { factor = 0.5  trait = careful }
    add_trait = wounded
}

# Switch
trigger_switch = {
    on_trigger = religion
    catholic = { piety = 100 }
    orthodox = { piety = 50 }
    fallback = { piety = 25 }
}
```

### 4.4 Systeme de Variables

```
set_variable = { which = ma_var value = 10 }
change_variable = { which = ma_var value = 1 }
subtract_variable = { which = ma_var value = 3 }
multiply_variable = { which = ma_var value = 2 }
divide_variable = { which = ma_var value = 4 }
export_to_variable = { which = ma_var value = martial }
check_variable = { which = ma_var value = 5 }        # Condition: >= 5
is_variable_equal = { which = ma_var value = 10 }     # Egalite exacte
```

### 4.5 Flags (Drapeaux)

| Type | Set | Check | Clear |
|------|-----|-------|-------|
| Personnage | `set_character_flag = X` | `has_character_flag = X` | `clr_character_flag = X` |
| Province | `set_province_flag = X` | `has_province_flag = X` | `clr_province_flag = X` |
| Titre | `set_title_flag = X` | `has_title_flag = X` | `clr_title_flag = X` |
| Dynastie | `set_dynasty_flag = X` | `has_dynasty_flag = X` | `clr_dynasty_flag = X` |
| Global | `set_global_flag = X` | `has_global_flag = X` | `clr_global_flag = X` |
| Artefact | `set_artifact_flag = X` | `has_artifact_flag = X` | `clr_artifact_flag = X` |
| Lignee | `set_bloodline_flag = X` | `has_bloodline_flag = X` | `clr_bloodline_flag = X` |

**IMPORTANT :** Toujours nettoyer les flags temporaires pour eviter le bloat des sauvegardes !

### 4.6 Effets Caches et Tooltips

```
hidden_effect = { ... }         # Effets sans tooltip (PREFERER)
hidden_trigger = { ... }        # Conditions sans tooltip (PREFERER)
hidden_tooltip = { ... }        # DEPRECIE -- utiliser hidden_effect/hidden_trigger
show_scope_change = no          # Supprimer le prefixe de scope dans le tooltip
custom_tooltip = { text = "CLE_LOCALISATION" }  # Tooltip personnalise
```

---

## 5. Systeme d'Evenements

### 5.1 Types d'Evenements

| Type | Scope | Visuel |
|------|-------|--------|
| `character_event` | Personnage | Popup standard |
| `letter_event` | Personnage | Style lettre |
| `narrative_event` | Personnage | Plein ecran narratif |
| `province_event` | Province | Popup contexte province |

### 5.2 Template d'Evenement Complet et Optimise

```
namespace = monmod

character_event = {
    id = monmod.1

    # === PRE-TRIGGERS (niveau moteur, les plus rapides) ===
    only_playable = yes
    only_rulers = yes
    only_capable = yes
    min_age = 16
    has_dlc = "Way of Life"

    # === PROPRIETES ===
    is_triggered_only = yes         # CRITIQUE pour on_action
    title = EVTNAME_monmod_1
    desc = EVTDESC_monmod_1
    picture = GFX_evt_throne_room
    border = GFX_event_normal_frame_diplomacy

    # === TRIGGER (conditions scriptees, apres pre-triggers) ===
    trigger = {
        # Tier 1 : Booleens simples (quasi gratuit)
        is_adult = yes
        is_alive = yes

        # Tier 2 : Flags et traits (lookup rapide)
        trait = ambitious
        NOT = { has_character_flag = monmod_cooldown }

        # Tier 3 : Navigation de scope simple (O(1))
        liege = { is_adult = yes }

        # Tier 4 : Petites iterations
        any_spouse = { trait = lustful }

        # Tier 5 : Grandes iterations (SEULEMENT si tout le reste passe)
        # any_realm_character = { ... }
    }

    # === IMMEDIATE (execute AVANT affichage des options) ===
    immediate = {
        set_character_flag = monmod_cooldown
        save_event_target_as = le_souverain

        random_courtier = {
            limit = {
                is_adult = yes
                NOT = { character = ROOT }
            }
            save_event_target_as = le_courtisan
        }
    }

    # === OPTIONS ===
    option = {
        name = EVTOPTA_monmod_1
        trigger = { NOT = { trait = craven } }    # Condition d'apparition

        ai_chance = {
            factor = 70
            modifier = { factor = 1.5  trait = ambitious }
            modifier = { factor = 0.3  trait = content }
        }

        prestige = 100
        event_target:le_courtisan = {
            opinion = {
                who = event_target:le_souverain
                modifier = opinion_grateful
                years = 10
            }
        }

        hidden_effect = {
            character_event = { id = monmod.2 days = 30 random = 15 }
        }
    }

    option = {
        name = EVTOPTB_monmod_1
        ai_chance = { factor = 30 }
        prestige = -50
    }

    # === AFTER (execute apres n'importe quelle option) ===
    after = {
        hidden_effect = {
            character_event = { id = monmod.99 days = 365 }  # Nettoyage
        }
    }
}

# === EVENEMENT DE NETTOYAGE ===
character_event = {
    id = monmod.99
    hide_window = yes
    is_triggered_only = yes
    immediate = {
        clr_character_flag = monmod_cooldown
    }
}
```

### 5.3 MTTH vs on_action : Le Choix Critique

| Methode | Performance | Utilisation |
|---------|-------------|-------------|
| **MTTH** | MAUVAISE -- evalue periodiquement pour TOUS les personnages | Eviter sauf necessite absolue |
| **on_action** | BONNE -- evalue uniquement aux moments definis | **TOUJOURS PREFERER** |

```
# === DANS common/on_actions/monmod_on_actions.txt ===
on_five_year_pulse = {
    random_events = {
        2000 = 0                    # Rien (la plupart du temps)
        100 = monmod.1              # Poids 100
        50 = monmod.2               # Poids 50 (2x moins probable)
    }
    events = {
        monmod.10                   # Se declenche TOUJOURS
    }
}
```

**Frequences des pulses (du plus couteux au moins couteux) :**

| Pulse | Frequence | Impact Performance |
|-------|-----------|-------------------|
| `on_yearly_pulse` | Annuel | ELEVE |
| `on_bi_yearly_pulse` | 2 ans | MOYEN-ELEVE |
| `on_five_year_pulse` | 5 ans | MOYEN |
| `on_decade_pulse` | 10 ans | FAIBLE |
| `on_yearly_childhood_pulse` | Annuel (2-16 ans) | MOYEN |
| `on_focus_pulse` | Annuel (avec focus) | MOYEN |
| `on_society_bi_yearly_pulse` | 2 ans (membres societe) | FAIBLE |

### 5.4 Namespaces

```
namespace = monmod               # Un namespace par fichier
# IDs format : monmod.1, monmod.2, etc.
# Maximum : 99,999 IDs par namespace
# Sans namespace : max 999,999
```

### 5.5 Pre-triggers Complets

| Pre-trigger | Type | Description |
|-------------|------|-------------|
| `only_playable` | bool | Souverains jouables uniquement |
| `only_rulers` | bool | Tous les personnages possedant des titres |
| `only_independent` | bool | Souverains independants |
| `only_capable` | bool | Pas incapables |
| `only_men` / `only_women` | bool | Filtre sexe |
| `prisoner` | bool | Statut prisonnier |
| `ai` | bool | IA ou joueur |
| `min_age` / `max_age` | int | Filtre d'age |
| `religion` / `religion_group` | id | Religion specifique |
| `culture` / `culture_group` | id | Culture specifique |
| `has_dlc` / `lacks_dlc` | string | DLC requis/absent |
| `has_character_flag` | id | Flag personnage |
| `has_global_flag` | id | Flag global |
| `war` | bool | En guerre |
| `in_command` | bool | A la tete de troupes |
| `is_married` | bool | Est marie |

---

## 6. Systeme de Decisions

### 6.1 Types de Decisions

| Type | Scope ROOT | Apparait |
|------|-----------|----------|
| `decisions` | Preneur de decision | Menu Intrigue |
| `targeted_decisions` | Personnage cible | Par personnage valide |
| `vassal_decisions` | Vassal/courtisan cible | Par vassal |
| `dynasty_decisions` | Membre de dynastie cible | Par membre |

### 6.2 Template de Decision Optimise

```
decisions = {
    ma_decision = {
        # === PRE-TRIGGERS (performance) ===
        only_playable = yes
        only_independent = yes
        is_high_prio = yes              # Icone d'alerte jaune
        ai_check_interval = 12          # IA verifie tous les 12 mois

        # === VISIBILITE ===
        potential = {
            is_ruler = yes
            NOT = { has_global_flag = decision_prise }
        }

        # === CONDITIONS D'ACTIVATION ===
        allow = {
            prestige = 1000
            wealth = 500
            completely_controls = d_cornwall
        }

        # === EFFET ===
        effect = {
            set_global_flag = decision_prise
            prestige = -500
            wealth = -500
            narrative_event = { id = monmod.100 }
        }

        # === COMPORTEMENT IA ===
        ai_will_do = {
            factor = 1
            modifier = { factor = 0   NOT = { wealth = 1000 } }
            modifier = { factor = 2   trait = ambitious }
        }
    }
}
```

### 6.3 Decision Ciblee

```
targeted_decisions = {
    ma_decision_ciblee = {
        filter = realm
        ai_target_filter = realm

        from_potential = {              # Conditions sur le PRENEUR (FROM)
            is_ruler = yes
        }

        potential = {                   # Conditions sur la CIBLE (ROOT)
            is_adult = yes
            NOT = { character = FROM }
        }

        allow = {
            FROM = { prestige = 500 }
        }

        effect = {
            FROM = { prestige = -200 }
            add_trait = content
        }

        ai_will_do = { factor = 0 }    # Desactiver pour l'IA
    }
}
```

---

## 7. Systeme de Scopes

### 7.1 References Speciales

| Scope | Description |
|-------|-------------|
| `ROOT` | Sujet principal de l'evenement/decision |
| `FROM` | Envoyeur/declencheur de l'evenement |
| `FROMFROM` | 2 niveaux en arriere |
| `PREV` | Scope precedent dans la chaine |
| `PREVPREV` | 2 scopes en arriere (max 4 : PREVPREVPREVPREV) |
| `THIS` | Scope courant (auto-reference) |

### 7.2 Event Targets : La Solution Superieure

```
# ANTI-PATTERN : Chaines PREV profondes
PREVPREVPREV = { ... }              # Illisible, fragile

# BONNE PRATIQUE : Event targets
immediate = {
    save_event_target_as = mon_perso
    random_courtier = {
        limit = { trait = genius }
        save_event_target_as = courtisan_genial
    }
}
option = {
    event_target:courtisan_genial = {
        opinion = { who = event_target:mon_perso modifier = opinion_grateful years = 10 }
    }
}
```

### 7.3 Hierarchie de Performance des Scopes

```
COUT CROISSANT :
  liege = { }                           # O(1) - navigation directe
  any_spouse = { }                      # O(petit) - liste personnelle
  any_child = { }                       # O(petit)
  any_courtier = { }                    # O(moyen) - cour
  any_vassal = { }                      # O(moyen) - vassaux directs
  any_realm_character = { }             # O(grand) - tout le royaume
  any_independent_ruler = { }           # O(grand)
  any_province = { }                    # O(tres grand) - toutes les provinces
  any_character = { }                   # O(tres grand) - TOUS les personnages vivants (~30k+)
```

### 7.4 Scopes de Navigation Directs

**Personnage -> Personnage :**
`father`, `mother`, `real_father`, `spouse`, `betrothed`, `consort`, `lover`, `killer`, `liege`, `top_liege`, `suzerain`, `regent`, `guardian`, `employer`, `host`, `current_heir`, `player_heir`, `job_chancellor`, `job_marshal`, `job_treasurer`, `job_spiritual`, `job_spymaster`

**Personnage -> Province/Titre :**
`location`, `capital_scope`, `primary_title`, `realm`

**Titre -> Personnage :**
`holder_scope`

**Titre -> Titre :**
`defacto_liege_title`, `dejure_liege_title`, `crownlaw_title`

---

## 8. Optimisation et Performance

### 8.1 Les 15 Regles d'Or de la Performance

1. **TOUJOURS** `is_triggered_only = yes` pour les evenements appeles par script/on_action
2. **TOUJOURS** utiliser les pre-triggers pour filtrer au niveau moteur
3. **PREFERER** les on_action pulses aux evenements MTTH
4. **UTILISER** le pulse le moins frequent possible
5. **EVITER** `any_character` / `any_province` / `any_title` -- scopes plus etroits
6. **ORDONNER** les triggers du moins couteux au plus couteux
7. **UTILISER** `save_event_target_as` au lieu de chaines PREV/FROM
8. **TOUJOURS** nettoyer flags et variables temporaires
9. **UTILISER** `ai_check_interval` sur les decisions (3, 12, ou plus)
10. **MINIMISER** les `triggered_modifiers` -- evalues CHAQUE JOUR pour chaque personnage possedant des titres
11. **UTILISER** `scripted_triggers` / `scripted_effects` (principe DRY)
12. **UTILISER** `hidden_effect` au lieu de `hidden_tooltip` (deprecie)
13. **INCLURE** des mecanismes de reduction de population
14. **UTILISER** `hide_window = yes` pour les evenements de traitement sans UI
15. **TESTER** avec `debug_mode`, `error.log`, et le mod Debug

### 8.2 Optimisation des Triggers

```
# === BONNE PRATIQUE : Du moins couteux au plus couteux ===
trigger = {
    # Tier 1 : Checks booleens/numeriques (gratuit)
    is_adult = yes
    age = 16

    # Tier 2 : Traits et flags (hash lookup rapide)
    trait = ambitious
    NOT = { has_character_flag = cooldown }

    # Tier 3 : Navigation scope O(1)
    liege = { is_adult = yes }

    # Tier 4 : Petites iterations
    any_spouse = { trait = lustful }

    # Tier 5 : UNIQUEMENT si tout le reste passe
    any_realm_character = {
        limit = { trait = heretic }
        count = 3
    }
}
```

### 8.3 Defines.lua pour la Performance

```lua
-- Dans common/defines.lua du mod (SEULES les valeurs modifiees)
NDefines.NAI.DOW_AGGRESSION_FACTOR = 0.75
NDefines.NEngine.EVENT_PROCESS_OFFSET = 100          -- Default: 20
NDefines.NEngine.COURTIER_EVENT_PROCESS_OFFSET = 255 -- Default: 100
NDefines.NCharacter.COURT_SIZE_LIMIT = 10
NDefines.NCharacter.FERTILITY_BASE_MULT = 0.4        -- Default: 0.5
```

### 8.4 Reduction de Population

Le bloat de population est la cause #1 du lag en fin de partie :

```
# Mecanisme de court pruning
character_event = {
    id = monmod_prune.1
    hide_window = yes
    is_triggered_only = yes
    only_rulers = yes
    only_playable = yes

    immediate = {
        any_courtier = {
            limit = {
                is_ruler = no
                age = 60
                NOT = { any_child = { is_alive = yes } }
                NOT = { is_close_relative = ROOT }
                NOT = { is_councillor = yes }
            }
            death = { death_reason = death_natural }
        }
    }
}
```

---

## 9. Systemes Avances

### 9.1 Traits

```
mon_trait = {
    personality = yes           # Trait de personnalite (max 4 par personnage !)
    random = yes                # Peut etre assigne aleatoirement
    ruler_designer_cost = 10

    # Attributs
    diplomacy = 2
    martial = -1
    stewardship = 3
    health = 0.5
    fertility = -0.1
    combat_rating = 10

    # IA
    ai_rationality = 10
    ai_zeal = -5
    ai_greed = 15
    ai_honor = 20
    ai_ambition = 10

    # Opinions
    general_opinion = 5
    same_opinion = 15
    opposite_opinion = -15
    vassal_opinion = 10

    # Oppositions
    opposites = { craven }

    # Icone : gfx/traits/ en 24x24 DDS
}
```

### 9.2 Casus Belli

```
mon_cb = {
    name = CB_MON_CB
    war_name = WAR_MON_CB
    sprite = 1
    truce_days = 3650
    is_permanent = yes
    hostility_level = hostile

    can_use = { ROOT = { ... } FROM = { ... } }
    can_use_title = { ... }
    is_valid = { ... }

    on_success = {
        ROOT = { prestige = 200 }
        FROM = { prestige = -200 }
    }
    on_success_title = {
        usurp_title_plus_barony_if_unlanded = { target = FROM type = invasion }
    }
    on_fail = { ROOT = { prestige = -100 } }
    on_reverse_demand = {
        ROOT = { prestige = -200 }
        FROM = { prestige = 200 }
    }

    ai_will_do = { factor = 1 }
}
```

**Scopes CB :** ROOT = attaquant, FROM = defenseur, FROMFROM = titre (dans `on_success_title`)

### 9.3 Religions

```
mon_groupe_religieux = {
    crusade_cb = crusade
    playable = yes

    ma_religion = {
        icon = 1
        color = { 0.8 0.8 0.0 }

        can_call_crusade = yes
        can_excommunicate = yes
        can_grant_divorce = yes
        investiture = yes
        religious_head = k_mon_chef_religieux

        holy_sites = { 333 334 335 336 337 }  # EXACTEMENT 5 !

        god_names = { GOD_GOD GOD_THE_LORD }
        evil_god_names = { DEVIL_SATAN }

        ma_heresie = {
            parent = ma_religion
            icon = 2
            color = { 0.7 0.5 0.0 }
        }
    }
}
```

### 9.4 Batiments

```
castle = {
    ca_mon_batiment_1 = {
        desc = ca_mon_batiment_1_desc
        trigger = { TECH_CASTLE_CONSTRUCTION = 0 }
        gold_cost = 100
        build_time = 365
        fort_level = 0.5
        levy_size = 0.05
        ai_creation_factor = 105

        ca_mon_batiment_2 = {
            prerequisites = { ca_mon_batiment_1 }
            trigger = { TECH_CASTLE_CONSTRUCTION = 2 }
            gold_cost = 200
            build_time = 547
            # ...
        }
    }
}
```

### 9.5 Societes

```
ma_societe = {
    primary_attribute = learning
    opinion_to_other_members = +10
    is_secret = no
    criminal = no

    active = { has_dlc = "Mystics" }

    can_join_society = {
        age = 16
        learning = 10
    }

    society_rank = {
        level = 1
        limit = 200
        modifier = { learning = 1 }
        decisions = { ma_decision_rang1 }
    }
    # ... rangs 2, 3, 4
}
```

### 9.6 Lignees (Bloodlines)

```
ma_lignee = {
    combat_rating = 5
    monthly_character_prestige = 0.25
    inheritance = patrilineal    # patrilineal, matrilineal, all_descendants
    allow_bastards = yes
    picture = GFX_bloodlines_symbol_custom
    flags = { bloodline_great_warriors }
}
```

### 9.7 Artefacts

```
mon_artefact = {
    quality = 4                 # 1-5
    slot = weapon
    diplomacy = 1
    martial = 3
    combat_rating = 1.0
    health = 0.5
    stacking = no
    indestructible = no
    picture = "GFX_mon_artefact"
    flags = { combat_weapon sword }
    active = { is_adult = yes }
}
```

### 9.8 Gouvernements

Les **groupes** de gouvernement sont hardcodes (feudal, republic, theocracy, tribal, nomadic). On peut ajouter des **types** dans chaque groupe :

```
feudal_governments = {
    mon_gouvernement = {
        preferred_holdings = { CASTLE }
        allowed_holdings = { CASTLE FORT }
        color = { 91 133 68 }
        potential = { NOT = { religion_group = muslim } }
        have_gender_laws = yes
        can_inherit = yes
    }
}
```

### 9.9 Lois de Succession (Holy Fury)

L'election est entierement scriptable depuis Holy Fury :

```
# common/succession_voting/mon_election.txt
mon_election = {
    elector_selection = { max_amount = 7 }
    candidate_trigger = { is_adult = yes }
    elector_trigger = { higher_real_tier_than = BARON }
    candidate_vote_score = {
        additive_modifier = { value = 50  is_primary_heir = FROM }
        additive_modifier = { value = 30  diplomacy = 15 }
    }
}
```

---

## 10. Comportement IA

### 10.1 Les 5 Parametres IA Caches

Chaque personnage IA a 5 scores caches modifies par les traits :

| Parametre | Effet |
|-----------|-------|
| `ai_rationality` | Pese les consequences militaires |
| `ai_zeal` | Aggressivite religieuse |
| `ai_greed` | Motivation par la richesse |
| `ai_honor` | Valeur de la loyaute |
| `ai_ambition` | Poursuite du pouvoir |

### 10.2 ai_will_do (Decisions) vs ai_chance (Evenements)

```
# ai_will_do : systeme ABSOLU (0.0 = jamais, 1.0 = 100%)
ai_will_do = {
    factor = 1                  # 100% si conditions remplies
    modifier = { factor = 0  trait = content }     # Jamais si content
    modifier = { factor = 2  trait = ambitious }   # Double si ambitieux
}

# ai_chance : systeme PROPORTIONNEL (seuls les ratios comptent)
option = {
    ai_chance = {
        factor = 70             # 70/(70+30) = 70% par defaut
        modifier = { factor = 2.0  trait = ambitious }  # 140/(140+30) = 82%
    }
}
option = {
    ai_chance = {
        factor = 30             # 30/(70+30) = 30% par defaut
    }
}
```

### 10.3 Defines IA Critiques

```lua
NDefines.NAI.DOW_AGGRESSION_FACTOR = 1.0        -- Frequence declarations de guerre
NDefines.NAI.REVOLT_AGGRESSION_FACTOR = 0.75     -- Frequence revoltes
NDefines.NAI.MIL_AI_COUNTER_INVADE_DISTANCE_THRESHOLD = 120
NDefines.NAI.NAVAL_INVASION_RANGE = 100
```

### 10.4 Limitations Hardcodees

Ce qui NE PEUT PAS etre modde :
- Pathfinding des armees et decisions tactiques
- IA de bataille (deploiement, flanc)
- Coordination des armees alliees
- Seuils de warscore pour la paix (partiellement configurable)

---

## 11. Outils et Workflow

### 11.1 Environnement de Developpement Recommande

| Composant | Recommandation |
|-----------|---------------|
| **Editeur principal** | VS Code avec extension CWTools |
| **Editeur backup** | Notepad++ avec plugin CK2language |
| **Encodage** | Windows-1252 (ANSI) -- JAMAIS UTF-8 |
| **Validation** | The Validator (standalone) + CWTools (in-editor) |
| **Version control** | Git avec symlinks vers le dossier mod |
| **CI/CD** | CWTools GitHub Actions + checks encodage |
| **Debugging** | `error.log` + `debug_mode` + CK2 Debug Mod |
| **Map** | CK2MapTools + GIMP + Nudge tool in-game |
| **Graphiques** | GIMP ou Paint.NET pour TGA (CoA, flags, portraits) |
| **Analyse sauvegardes** | CK2Edit + paradox-tools |
| **Distribution** | Steam Workshop (dossier non-zippe, publier depuis le launcher) |
| **Gestion de mods** | Irony Mod Manager |

### 11.2 Fichiers de Log

| Fichier | Emplacement | Contenu |
|---------|-------------|---------|
| `error.log` | `Documents/Paradox Interactive/CK2/logs/` | Erreurs de syntaxe, textures manquantes |
| `game.log` | Meme dossier | Activite generale, evenements |
| `setup.log` | Meme dossier | Initialisation, checksum |

### 11.3 Commandes Console Essentielles

| Commande | Description |
|----------|-------------|
| `debug_mode` | Active les infos de debug dans les tooltips |
| `charinfo` | Affiche les IDs dans les tooltips portrait |
| `event [id] [char_id]` | Declenche un evenement |
| `add_trait [trait] [char_id]` | Ajoute un trait |
| `remove_trait [trait] [char_id]` | Retire un trait |
| `cash [montant]` | Ajoute de l'or |
| `observe` | Mode observateur |
| `play [char_id]` | Jouer un personnage |
| `allow_laws` | Changer les lois librement |

### 11.4 `.gitignore` pour Mods CK2

```gitignore
.DS_Store
Thumbs.db
desktop.ini
.vscode/
*.swp
*~
*.ck2
*.bak
flagfiles_*
logs/
```

### 11.5 Workflow Git Recommande

1. Repo Git **separe** du dossier mod du jeu (utiliser des symlinks)
2. **Valider avant chaque commit** (The Validator ou CWTools)
3. **Main/master stable** -- branches de feature pour le dev
4. **Tags de release** avec numeros de version
5. **CI avec CWTools GitHub Actions**
6. **References d'issues** dans les messages de commit

---

## 12. Patterns des Mods Majeurs

### 12.1 Lecons par Mod

| Mod | Lecon Principale |
|-----|-----------------|
| **AGOT** | Mecaniques complexes via event chains + traits comme flags |
| **HIP** | Architecture modulaire avec composants partages |
| **Elder Kings** | Code propre + `replace_path` = performance > vanilla |
| **After the End** | Support DLC modulaire (dossiers separes par DLC) |
| **WtWSMS** | Nommage descriptif des fichiers + scripts d'installation |
| **CK2Plus** | Construction sur CleanSlate (base propre et corrigee) |

### 12.2 Blueprint d'Architecture

```
MonMod.mod
MonMod/
  common/
    scripted_triggers/
      00_scripted_triggers.txt          # Overrides de base
      monmod_scripted_triggers.txt      # Triggers specifiques
    scripted_effects/
      00_scripted_effects.txt
      monmod_scripted_effects.txt
    on_actions/
      monmod_on_actions.txt             # Hooks on_action du mod
    traits/
      monmod_traits.txt                 # NE PAS modifier vanilla
  events/
    monmod_events.txt                   # Un namespace par fichier
    monmod_quest_events.txt
  decisions/
    monmod_decisions.txt
  localisation/
    00_monmod.csv                       # Prefixe 00_ pour priorite
```

### 12.3 Patterns de Succes des Petits Mods

| Pattern | Pourquoi ca marche |
|---------|-------------------|
| Focus unique | Fait une chose extremement bien |
| Compatibilite large | Ne copie pas les fichiers vanilla inutilement |
| Configurabilite | Game rules au demarrage |
| Comble un manque evident | Adresse quelque chose de clairement absent |
| Polish visuel | Impact immediat |

---

## 13. IA/LLM pour le Modding

### 13.1 Ce que les LLM font BIEN

1. **Brainstorming d'idees d'evenements** -- generer 50 concepts, affiner
2. **Ecriture de localisation** -- textes narratifs, descriptions, traductions
3. **Generation de boilerplate** -- squelettes d'evenements, structures de decisions
4. **Debugging logique** -- expliquer pourquoi un trigger ne fonctionne pas
5. **Recherche historique** -- contexte pour evenements et flavor text

### 13.2 Ce que les LLM font MAL

1. **Confusion de syntaxe entre jeux Paradox** -- melangent CK2, CK3, EU4, HOI4
2. **Hallucination de commandes** -- inventent des triggers/effets inexistants
3. **Degradation sur les longues conversations** -- qualite baisse
4. **Encodage** -- generent souvent en UTF-8 au lieu de Windows-1252

### 13.3 Best Practices pour l'Utilisation des LLM

1. **Fournir des exemples** -- code vanilla CK2 comme reference
2. **Generer en petits morceaux** -- un evenement a la fois
3. **TOUJOURS valider** -- chaque sortie doit etre verifiee et testee
4. **Commencer par la localisation** -- meilleur ratio effort/valeur
5. **Iterer avec corrections** -- corriger les erreurs et re-prompter
6. **Separer les preoccupations** -- LLM pour le narratif, humain pour le script (ou inversement)

### 13.4 Exemple Existant : ChatGPT Flavor Pack (CK3)

- ~100,000 mots de texte generes par IA
- Demontre le potentiel pour la generation de contenu
- Focuse sur la localisation, PAS le code de script

### 13.5 Opportunite pour CK2-MOD-AI

Il n'existe **aucun outil IA specifiquement concu pour generer du code Paradox scriptable**. C'est un gap significatif que ce projet pourrait combler :
- Generation de squelettes d'evenements valides
- Validation automatique de syntaxe
- Suggestions de triggers/effets contextuelles
- Generation de localisation multilingue
- Templates de best practices integres

---

## 14. Anti-Patterns et Erreurs Courantes

### 14.1 Erreurs Critiques

| Anti-Pattern | Consequence | Solution |
|--------------|------------|----------|
| UTF-8 au lieu de ANSI | Crashes, texte corrompu, evenements silencieusement casses | Toujours Windows-1252 |
| Extension `.mod.txt` | Mod invisible dans le launcher | Desactiver "Cacher les extensions" |
| Mod dans le dossier Steam | Ecrase par les mises a jour | Utiliser Documents/Paradox Interactive/ |
| `replace_path` sur `localisation/` | Casse la localisation des autres mods | Ne jamais l'utiliser pour localisation |
| Evenement on_action sans `is_triggered_only` | Evalue aussi comme MTTH = double cout | Toujours ajouter `is_triggered_only = yes` |
| > 4 traits de personnalite | CK2 supprime aleatoirement les extras | Limiter a 4 personality traits |
| Flags jamais nettoyes | Bloat des sauvegardes | Toujours `clr_*_flag` apres usage |
| `any_character` dans les triggers | Performance catastrophique | Utiliser des scopes plus etroits |
| `triggered_modifiers` excessifs | Evalues CHAQUE JOUR | Preferer les modifiers par evenement |
| Variables utilisees comme booleens | Gaspillage de ressources | Utiliser des flags |

### 14.2 Erreurs de Design

| Anti-Pattern | Solution |
|--------------|----------|
| Copier des fichiers vanilla entiers pour une petite modification | Modifier uniquement ce qui change (fichier additif) |
| Ignorer `error.log` | Le verifier apres chaque modification |
| Pas de namespace | Collisions d'IDs entre mods |
| MTTH court (< 30 jours) | Utiliser on_action pulses |
| Plus de 8-10 options par evenement | Options sortent de la fenetre |
| `dependencies` mal comprises | Ce sont des directives d'ORDRE, pas des vrais dependances |

---

## 15. Checklist du Moddeur

### Avant de Commencer
- [ ] VS Code ou Notepad++ configure en Windows-1252
- [ ] Extension CWTools ou CK2language installee
- [ ] Dossier mod dans `Documents/Paradox Interactive/Crusader Kings II/mod/`
- [ ] Fichier `.mod` avec extension reelle (pas `.mod.txt`)
- [ ] Dossier mod en minuscules

### Pour Chaque Fichier
- [ ] Encodage Windows-1252 (ANSI)
- [ ] Nom de fichier en minuscules
- [ ] Structure de dossier miroir de vanilla
- [ ] Namespace declare (pour les evenements)

### Pour Chaque Evenement
- [ ] `is_triggered_only = yes` si appele par script/on_action
- [ ] Pre-triggers utilises
- [ ] Triggers ordonnes du moins au plus couteux
- [ ] `save_event_target_as` au lieu de chaines PREV/FROM
- [ ] Flags temporaires nettoyes
- [ ] Options avec `ai_chance` pour l'IA
- [ ] Localisation correspondante dans `localisation/`
- [ ] Event de nettoyage si necessaire

### Pour Chaque Decision
- [ ] `ai_check_interval` defini (>= 3)
- [ ] Pre-triggers de decision (`only_rulers`, etc.)
- [ ] `ai_will_do` configure

### Avant Publication
- [ ] The Validator execute sans erreurs
- [ ] `error.log` verifie apres test en jeu
- [ ] Test avec `event [id] [char_id]` en console
- [ ] Test en mode observateur sur 50+ ans
- [ ] Localisation complete pour tout le contenu
- [ ] `.gitignore` configure
- [ ] README avec instructions d'installation
- [ ] Changelog maintenu

---

## 16. Ressources et Communaute

### Documentation Officielle
- [Paradox Wiki - Modding](https://ck2.paradoxwikis.com/Modding)
- [Paradox Wiki - Creating a Mod](https://ck2.paradoxwikis.com/Creating_a_mod)
- [Paradox Wiki - Event Modding](https://ck2.paradoxwikis.com/Event_modding)
- [Paradox Wiki - Scripting](https://ck2.paradoxwikis.com/Scripting)
- [Paradox Wiki - Conditions](https://ck2.paradoxwikis.com/Conditions)
- [Paradox Wiki - Commands](https://ck2.paradoxwikis.com/Commands)
- [Paradox Wiki - Scopes](https://ck2.paradoxwikis.com/Scopes)
- [Paradox Wiki - Optimization](https://ck2.paradoxwikis.com/Optimization)

### Forums et Communaute
- [Paradox Forums - CK2 Mods](https://forum.paradoxplaza.com/forum/forums/crusader-kings-ii-user-modifications.682/)
- [Paradox Forums - Guide Your First Mod](https://forum.paradoxplaza.com/forum/threads/guide-your-first-mod.1001172/)
- [Paradox Forums - Modding Mega Thread](https://forum.paradoxplaza.com/forum/threads/crusader-kings-ii-modding-tutorials-faq-tools-sources-mega-thread.603860/)
- [Steam - Sinful CK2 Modding Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=923819414)
- [Discord - CK AGOT (87k+ membres)](https://discord.com/invite/ckagot)

### Outils GitHub
- [CK2Plus](https://github.com/ck2plus/CK2Plus) - Mod majeur open-source
- [CleanSlate](https://github.com/ck2plus/CleanSlate) - Base propre pour mods
- [cwtools-ck2-config](https://github.com/cwtools/cwtools-ck2-config) - Definitions de scopes
- [ck2debug](https://github.com/rquinio/ck2debug) - Mod de debugging
- [CK2 Syntax Highlighting](https://github.com/colin-haber/ck2) - VS Code extension
- [Paradox Game Converters](https://github.com/ParadoxGameConverters) - Outils de conversion
- [After the End Fan Fork](https://github.com/9Kbits/ateff) - Total conversion exemplaire
- [WtWSMS](https://github.com/loup99/WtWSMS) - Extension temporelle

### Outils Standalone
- [The Validator](https://forum.paradoxplaza.com/forum/threads/the-validator-find-errors-quickly-and-with-minimal-pain.597480/) - Validation statique
- [Irony Mod Manager](https://bcssov.github.io/IronyModManager/) - Gestion avancee de mods
- [CK2Edit](https://github.com/UberFoX/CK2Edit) - Editeur de sauvegardes
- [CK2MapTools](https://forum.paradoxplaza.com/forum/threads/tools-ck2maptools-automating-some-of-the-map-generation-process.1116396/) - Outils carte

---

> **Ce rapport a ete compile a partir de 10 agents de recherche paralleles couvrant : la documentation officielle Paradox, les forums communautaires, l'analyse de 15+ mods majeurs (AGOT, HIP, Elder Kings, After the End, WtWSMS, CK2Plus, CleanSlate, Warhammer Geheimnisnacht, Lux Invicta), les outils de modding, l'optimisation du moteur Clausewitz, le comportement IA, les systemes avances, et les derniers developpements 2025-2026.**
