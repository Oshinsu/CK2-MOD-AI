# CK2 Reference Technique Complete
## Appendice au Rapport SOTA - Fevrier 2026

> Ce document contient les references techniques detaillees : listes completes de conditions, effets, scopes, on_actions, et exemples de code avances.

---

## 1. Conditions / Triggers - Reference Complete

### 1.1 Attributs de Personnage

| Trigger | Syntaxe | Description |
|---------|---------|-------------|
| `age` | `age = 16` | Age minimum |
| `diplomacy` | `diplomacy = 10` | Diplomatie (base + education) |
| `martial` | `martial = 10` | Martial |
| `stewardship` | `stewardship = 10` | Intendance |
| `intrigue` | `intrigue = 10` | Intrigue |
| `learning` | `learning = 10` | Savoir |
| `realm_diplomacy` | `realm_diplomacy = 15` | Diplomatie + bonus conseillers |
| `health` | `health = 5` | Sante |
| `fertility` | `fertility = 0.5` | Fertilite |
| `combat_rating` | `combat_rating = 50` | Score combat personnel |

### 1.2 Statut de Personnage

| Trigger | Description |
|---------|-------------|
| `is_ruler` | Possede un titre |
| `is_female` | Est femme |
| `is_adult` | Est adulte |
| `is_alive` | Est vivant |
| `is_married` | Est marie |
| `is_pregnant` | Est enceinte |
| `is_ill` | Est malade |
| `is_incapable` | Est incapable |
| `is_landed` | Possede un titre de terre |
| `is_playable` | Souverain jouable |
| `prisoner` | Est prisonnier |
| `is_lowborn` | Sans dynastie |
| `immortal` | Est immortel |
| `ai` | Controle par l'IA |
| `in_command` | A la tete de troupes |
| `in_battle` | En bataille |
| `war` | En guerre |
| `is_councillor` | Membre du conseil |
| `is_powerful_vassal` | Vassal puissant |
| `diplomatic_immunity` | Immunite diplomatique |

### 1.3 Gouvernement

| Trigger | Description |
|---------|-------------|
| `is_feudal` | Gouvernement feodal |
| `is_tribal` | Gouvernement tribal |
| `is_republic` | Republique |
| `is_theocracy` | Theocratie |
| `is_nomadic` | Nomade |
| `is_merchant_republic` | Republique marchande |
| `is_patrician` | Patricien |
| `government` | Type specifique (`government = feudal_government`) |
| `independent` | Pas de suzerain |

### 1.4 Religion et Culture

| Trigger | Syntaxe |
|---------|---------|
| `religion` | `religion = catholic` ou `religion = ROOT` |
| `religion_group` | `religion_group = christian` |
| `true_religion` | Religion vraie (ignore secrete) |
| `secret_religion` | Religion secrete |
| `is_heretic` | Est heretique |
| `culture` | `culture = french` ou `culture = ROOT` |
| `culture_group` | `culture_group = latin` |

### 1.5 Traits

| Trigger | Syntaxe |
|---------|---------|
| `trait` | `trait = brave` |
| `num_of_traits` | `num_of_traits = 5` |
| `personality_traits` | `personality_traits = 3` |
| `lifestyle_traits` | `lifestyle_traits = 1` |

### 1.6 Ressources

| Trigger | Syntaxe |
|---------|---------|
| `prestige` | `prestige = 500` |
| `piety` | `piety = 100` |
| `wealth` | `wealth = 200` |
| `monthly_income` | `monthly_income = 5.0` |
| `realm_levies` | `realm_levies = 5000` |
| `demesne_size` | `demesne_size = 5` |
| `infamy` | `infamy = 50.0` |

### 1.7 Titres et Revendications

| Trigger | Description |
|---------|-------------|
| `has_landed_title` | Possede un titre specifique |
| `has_claim` / `has_strong_claim` / `has_weak_claim` | Revendication |
| `tier` | Rang (BARON, COUNT, DUKE, KING, EMPEROR) |
| `higher_tier_than` / `lower_tier_than` | Comparaison de rang |
| `completely_controls` | Controle complet d'un titre |

### 1.8 Relations

| Trigger | Description |
|---------|-------------|
| `vassal_of` | Vassal direct |
| `is_liege_of` | Est suzerain de |
| `same_realm` | Meme royaume |
| `is_close_relative` | Famille proche |
| `is_lover` / `is_friend` / `is_rival` | Relations personnelles |
| `war_with` | En guerre contre |
| `is_allied_with` | Allie avec |
| `opinion = { who = ROOT value = 50 }` | Opinion minimum |

### 1.9 Flags et Modificateurs

| Trigger | Syntaxe |
|---------|---------|
| `has_character_flag` | `has_character_flag = mon_flag` |
| `had_character_flag` | `had_character_flag = { flag = X days = 365 }` |
| `has_global_flag` | `has_global_flag = mon_flag` |
| `has_character_modifier` | `has_character_modifier = mon_modif` |
| `has_province_modifier` | `has_province_modifier = mon_modif` |

### 1.10 Conditions Speciales

| Trigger | Description |
|---------|-------------|
| `has_dlc` | DLC requis |
| `has_game_rule` | `has_game_rule = { name = X value = Y }` |
| `year` | `year = 1066` (annee >= X) |
| `random` | `random = 50` (pourcentage 1-100) |
| `always` | `always = yes` ou `always = no` |

---

## 2. Effets / Commands - Reference Complete

### 2.1 Traits et Attributs

| Effet | Syntaxe |
|-------|---------|
| `add_trait` | `add_trait = brave` |
| `remove_trait` | `remove_trait = craven` |
| `change_diplomacy` | `change_diplomacy = 2` |
| `change_martial` | `change_martial = -1` |
| `change_stewardship` | `change_stewardship = 3` |
| `change_intrigue` | `change_intrigue = 1` |
| `change_learning` | `change_learning = -2` |
| `health` | `health = -1` |
| `fertility` | `fertility = 0.1` |

### 2.2 Ressources

| Effet | Syntaxe |
|-------|---------|
| `prestige` | `prestige = 500` (negatif pour retirer) |
| `piety` | `piety = -100` |
| `wealth` | `wealth = 200` |
| `decadence` | `decadence = -10` |

### 2.3 Evenements de Vie

| Effet | Syntaxe |
|-------|---------|
| `death` | `death = { death_reason = death_battle killer = FROM }` |
| `imprison` | `imprison = ROOT` |
| `banish` | `banish = yes` |
| `abdicate` | `abdicate = yes` |
| `move_character` | `move_character = ROOT` |
| `excommunicate` | `excommunicate = yes` |

### 2.4 Relations

| Effet | Syntaxe |
|-------|---------|
| `add_spouse` | `add_spouse = ROOT` (patrilineaire) |
| `add_spouse_matrilineal` | Mariage matrilineaire |
| `remove_spouse` | Divorce |
| `add_consort` / `remove_consort` | Concubine |
| `add_lover` / `remove_lover` | Amant |
| `add_friend` / `remove_friend` | Ami |
| `add_rival` / `remove_rival` | Rival |
| `add_claim` / `add_pressed_claim` | Ajouter revendication |

### 2.5 Opinions

```
opinion = {
    who = FROM
    modifier = opinion_grateful
    years = 10
}

reverse_opinion = {
    who = FROM
    modifier = opinion_angry
    years = 5
}
```

### 2.6 Modificateurs

```
add_character_modifier = {
    name = mon_modif
    duration = 3650     # Jours (-1 = permanent)
    hidden = no
}

add_province_modifier = {
    name = mon_modif
    duration = -1       # Permanent
}
```

### 2.7 Titres

| Effet | Description |
|-------|-------------|
| `grant_title` | Donner un titre |
| `usurp_title` | Usurper un titre |
| `destroy_landed_title` | Detruire un titre |
| `set_defacto_liege` | Changer le suzerain |
| `make_tributary` | Rendre tributaire |

### 2.8 Creation de Personnage

```
create_character = {
    random_traits = yes
    dynasty = ROOT
    religion = ROOT
    culture = ROOT
    female = no
    age = 25
    trait = brave
    trait = brilliant_strategist
    attributes = { 8 12 6 9 7 }
    health = 6
    fertility = 0.5
}
```

### 2.9 Spawn d'Unites

```
spawn_unit = {
    owner = ROOT
    province = ROOT
    home = ROOT
    troops = {
        light_infantry = { 500 500 }
        heavy_infantry = { 200 200 }
        archers = { 100 100 }
    }
    disband_on_peace = yes
    maintenance_multiplier = 0
    earmark = mes_troupes
}
```

---

## 3. On_Actions - Reference Complete

### 3.1 Pulses Periodiques

| Hook | Frequence | ROOT |
|------|-----------|------|
| `on_yearly_pulse` | Annuel | Personnage |
| `on_bi_yearly_pulse` | 2 ans | Personnage |
| `on_five_year_pulse` | 5 ans | Personnage |
| `on_decade_pulse` | 10 ans | Personnage |
| `on_yearly_childhood_pulse` | Annuel (2-16) | Enfant |
| `on_childhood_pulse` | 6.5, 8.5, 10.5 ans | Enfant |
| `on_adolescence_pulse` | 12.5, 14.5 ans | Ado |
| `on_focus_pulse` | Annuel | Personnage avec focus |
| `on_society_bi_yearly_pulse` | 2 ans | Membre societe |

### 3.2 Evenements de Vie

| Hook | ROOT | FROM |
|------|------|------|
| `on_birth` | Nouveau-ne | Mere |
| `on_post_birth` | Mere | -- |
| `on_pregnancy` | Mere (2 mois) | -- |
| `on_adulthood` | Personnage | -- |
| `on_death` | Mourant | -- |
| `on_marriage` | Personnage | Conjoint |
| `on_divorce` | Personnage | Ex-conjoint |

### 3.3 Militaire

| Hook | ROOT | FROM |
|------|------|------|
| `on_battle_won` / `on_battle_lost` | Personnage | -- |
| `on_major_battle_won` / `lost` | Personnage | -- |
| `on_siege_won_leader` | Leader | Titre |
| `on_siege_over_winner` | Vainqueur | Titre |
| `on_combat_pulse` | Personnage | -- |
| `on_war_started` | Attaquant | Defenseur |
| `on_war_ended_victory` | Vainqueur | Perdant |
| `on_war_ended_defeat` | Perdant | Vainqueur |
| `on_war_ended_whitepeace` | Personnage | Personnage |

### 3.4 Titres et Succession

| Hook | ROOT | FROM | FROMFROM |
|------|------|------|----------|
| `on_new_holder` | Nouveau possesseur | Titre | Ancien possesseur |
| `on_new_holder_inheritance` | Heritier | Titre | Defunt |
| `on_new_holder_usurpation` | Usurpateur | Titre | Victime |
| `on_create_title` | Createur | Titre | -- |

### 3.5 Intrigue

| Hook | ROOT | FROM |
|------|------|------|
| `on_assassination` | Cible | Tueur |
| `on_assassination_disc` | Cible | Tueur (decouvert) |
| `on_failed_assassination` | Cible | Tenteur |
| `on_became_imprisoned` | Prisonnier | Emprisonnneur |
| `on_released_from_prison` | Prisonnier | Liberateur |
| `on_executed` | Execute | Executeur |

### 3.6 Religion

| Hook | Description |
|------|-------------|
| `on_character_convert_religion` | ROOT = converti, FROM = ancienne religion |
| `on_heresy_takeover` | Heresie devient mainstream |
| `on_reform_religion` | Religion reformee |
| `on_crusade_creation` | Croisade appelee |
| `on_crusade_success` / `failure` | Issue de croisade |

### 3.7 Divers

| Hook | Description |
|------|-------------|
| `on_startup` | Chargement de partie (TOUS les personnages) |
| `on_game_start` | Nouvelle partie uniquement |
| `on_player_change` | Changement de personnage joueur |
| `on_tyranny` | ROOT = vassal mecontent, FROM = tyran |
| `on_rebel_revolt` | ROOT = province |

---

## 4. Iterateurs (any_* et random_*)

### 4.1 Personnages

| Scope | Source | Description |
|-------|--------|-------------|
| `any_character` | Global | TOUS les personnages (TRES COUTEUX) |
| `any_playable_ruler` | Global | Souverains jouables |
| `any_independent_ruler` | Personnage | Souverains independants |
| `any_vassal` | Personnage | Vassaux directs |
| `any_realm_character` | Personnage | Tous dans le royaume |
| `any_courtier` | Personnage | Courtisans |
| `any_dynasty_member` | Personnage | Membres de dynastie |
| `any_child` | Personnage | Enfants vivants |
| `any_sibling` | Personnage | Freres et soeurs |
| `any_spouse` | Personnage | Conjoints |
| `any_consort` | Personnage | Concubines |
| `any_close_relative` | Personnage | Famille proche |
| `any_lover` / `any_friend` / `any_rival` | Personnage | Relations |
| `any_allied_character` | Personnage | Allies |
| `any_current_enemy` | Personnage | Ennemis en guerre |
| `any_society_member` | Personnage | Membres de societe |
| `any_bloodline_member` | Lignee | Porteurs de lignee |

### 4.2 Titres

| Scope | Source | Description |
|-------|--------|-------------|
| `any_claim` | Personnage | Titres revendiques |
| `any_demesne_title` | Personnage | Titres possedes |
| `any_realm_title` | Personnage | Titres du royaume |
| `any_landed_title` | Global | Tous les titres |
| `any_de_jure_vassal_title` | Titre | Titres vassaux de jure |
| `any_previous_holder` | Titre | Anciens possesseurs |
| `any_claimant` | Titre | Revendicateurs |

### 4.3 Provinces

| Scope | Source | Description |
|-------|--------|-------------|
| `any_province` | Global | TOUTES les provinces |
| `any_realm_province` | Personnage | Provinces du royaume |
| `any_demesne_province` | Personnage | Provinces possedees |
| `any_neighbor_province` | Province | Provinces adjacentes |

### 4.4 Note sur random_*

Chaque `any_*` a un equivalent `random_*` qui selectionne UN element aleatoire. Les `random_*` sont **UNIQUEMENT des effets** (pas des conditions).

```
random_courtier = {
    limit = { is_adult = yes  is_female = yes }
    add_trait = fair
}
```

---

## 5. Exemples de Code Avances

### 5.1 Chaine d'Evenements Complete

```
namespace = quete

# Demarrage de quete
character_event = {
    id = quete.1
    is_triggered_only = yes
    only_playable = yes
    only_rulers = yes
    min_age = 16
    title = EVTNAME_quete_1
    desc = EVTDESC_quete_1
    picture = GFX_evt_throne_room

    trigger = {
        NOT = { has_character_flag = quete_active }
        is_eligible_for_quest = yes    # Scripted trigger
    }

    immediate = {
        set_character_flag = quete_active
        save_event_target_as = heros
    }

    option = {
        name = EVTOPTA_quete_1
        trigger = { NOT = { trait = craven } }
        ai_chance = { factor = 70 modifier = { factor = 1.5 trait = ambitious } }
        hidden_effect = {
            character_event = { id = quete.2 days = 30 random = 15 }
        }
    }

    option = {
        name = EVTOPTB_quete_1
        ai_chance = { factor = 30 }
        hidden_effect = {
            clr_character_flag = quete_active
        }
    }
}

# Traitement cache (resolution)
character_event = {
    id = quete.2
    hide_window = yes
    is_triggered_only = yes

    trigger = {
        has_character_flag = quete_active
        is_alive = yes
    }

    immediate = {
        random_list = {
            50 = { character_event = { id = quete.3 } }  # Succes
            30 = { character_event = { id = quete.4 } }  # Succes partiel
            20 = { character_event = { id = quete.5 } }  # Echec
        }
    }
}

# Succes
character_event = {
    id = quete.3
    is_triggered_only = yes
    title = EVTNAME_quete_3
    desc = EVTDESC_quete_3
    picture = GFX_evt_victory

    option = {
        name = EVTOPTA_quete_3
        apply_quest_reward = yes    # Scripted effect
        hidden_effect = {
            character_event = { id = quete.99 }
        }
    }
}

# Nettoyage
character_event = {
    id = quete.99
    hide_window = yes
    is_triggered_only = yes
    immediate = {
        clr_character_flag = quete_active
        clear_event_target = heros
    }
}
```

### 5.2 Scripted Triggers et Effects

```
# common/scripted_triggers/quete_triggers.txt
is_eligible_for_quest = {
    is_adult = yes
    is_ruler = yes
    is_incapable = no
    NOT = { trait = content }
    NOT = { has_character_flag = on_quest_cooldown }
    prisoner = no
    in_command = no
}

# common/scripted_effects/quete_effects.txt
apply_quest_reward = {
    wealth = 100
    prestige = 50
    add_trait = brave
    set_character_flag = completed_quest
    clr_character_flag = on_quest_cooldown
}

cleanup_quest = {
    clr_character_flag = quete_active
    clr_character_flag = quest_step_1
    clr_character_flag = quest_step_2
    clear_event_target = quest_target
}
```

### 5.3 Decision avec Game Rules

```
# common/game_rules/monmod_rules.txt
monmod_difficulty = {
    name = "MONMOD_DIFFICULTY"
    group = "MONMOD_GROUP"
    default = { name = normal }

    easy = {
        name = easy
        text = "MONMOD_EASY_DESC"
    }
    normal = {
        name = normal
        text = "MONMOD_NORMAL_DESC"
    }
    hard = {
        name = hard
        text = "MONMOD_HARD_DESC"
    }
}
```

```
# Utilisation dans un evenement
trigger = {
    has_game_rule = { name = monmod_difficulty value = hard }
}
```

### 5.4 Opinion Modifier

```
# common/opinion_modifiers/monmod_opinions.txt
opinion_grateful = {
    opinion = 30
    months = 120
    prison_reason = no
    banish_reason = no
    execute_reason = no
    revoke_reason = no
    divorce_reason = no
}

opinion_angered = {
    opinion = -25
    months = 60
}
```

### 5.5 Trait avec Potentiel Conditionnel

```
# common/traits/monmod_traits.txt
knight_templar = {
    personality = yes
    diplomacy = 1
    martial = 4
    learning = 2
    combat_rating = 15

    ai_zeal = 30
    ai_honor = 20

    same_opinion = 15
    church_opinion = 10
    opposite_opinion = -10

    opposites = { cynical }

    # Visible uniquement pour les chretiens
    potential = {
        religion_group = christian
    }

    # Icone : gfx/traits/knight_templar.dds (24x24)
}
```

### 5.6 Personnage Historique

```
# history/characters/monmod_characters.txt
900001 = {
    name = "Guillaume"
    dynasty = 752
    religion = "catholic"
    culture = "norman"
    trait = "brave"
    trait = "ambitious"
    trait = "brilliant_strategist"
    father = 900000
    mother = 900010

    1027.1.1 = { birth = "yes" }
    1053.1.1 = { add_spouse = 900050 }
    1066.9.28 = { add_trait = "wroth" }
    1087.9.9 = { death = "yes" }
}
```

---

## 6. Portrait DNA Reference

### Positions DNA (11 lettres)

| Index | Feature | Mapping |
|-------|---------|---------|
| d0 | Cou | a=0, b=1, ... |
| d1 | Menton | |
| d2 | Bouche | |
| d3 | Nez | |
| d4 | Joues | |
| d5 | (Inutilise) | |
| d6 | Yeux | |
| d7 | Oreilles | |
| d8 | Couleur cheveux/yeux | |
| d9 | (Inutilise) | |

### Portrait Layer Format

```
"GFX_sprite_name:[d|p|c]INDEX[:color_suffix]"
# d = DNA, p = Property, c = Clothing override
# :h = couleur cheveux, :e = couleur yeux
```

---

## 7. Map Modding Quick Reference

### Fichiers Cles

| Fichier | Format | Description |
|---------|--------|-------------|
| `map/provinces.bmp` | BMP 24-bit RGB | Carte des provinces (couleurs uniques) |
| `map/definition.csv` | CSV `;` | ID;R;G;B;Nom;x |
| `map/default.map` | TXT | max_provinces, sea_zones, references |
| `map/topology.bmp` | BMP | Carte d'elevation |
| `map/terrain.bmp` | BMP 4-bit indexed | Types de terrain |
| `map/rivers.bmp` | BMP | Riveres |
| `map/adjacencies.csv` | CSV | Connexions speciales (detroits) |
| `map/positions.txt` | TXT | Positions des villes/unites |

### Ajouter une Province

1. Peindre couleur unique dans `provinces.bmp` (BMP 24-bit, pas d'antialiasing)
2. Ajouter ligne dans `definition.csv`
3. Incrementer `max_provinces` dans `default.map`
4. Creer `history/provinces/ID - Nom.txt`
5. Ajouter titre county dans `common/landed_titles/`
6. Creer `history/titles/c_nom.txt`
7. Ajouter localisation

---

*Document genere le 28 fevrier 2026 par analyse de 10 agents de recherche paralleles.*
