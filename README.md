# CK2-MOD-AI

AI-assisted Crusader Kings II modding toolkit and research.

## Documentation

### Research Reports (February 2026)

- **[CK2 Modding Best Practices 2026](docs/CK2_MODDING_BEST_PRACTICES_2026.md)** - Comprehensive SOTA report covering:
  - State of CK2 modding in 2026 (community, tools, mods)
  - Mod architecture and file structure
  - Clausewitz scripting system (triggers, effects, scopes, variables)
  - Event system (MTTH vs on_action, namespaces, pre-triggers)
  - Decision system (decisions, targeted decisions)
  - Performance optimization (15 golden rules)
  - Advanced systems (traits, CB, religions, buildings, societies, bloodlines, artifacts, governments, succession)
  - AI behavior modding (5 hidden parameters, ai_will_do, ai_chance, defines.lua)
  - Tools and workflow (VS Code, CWTools, Validator, Git, CI/CD)
  - Patterns from major mods (AGOT, HIP, Elder Kings, After the End, WtWSMS, CK2Plus)
  - AI/LLM-assisted modding (opportunities, limitations, best practices)
  - Anti-patterns and common mistakes
  - Complete modder checklist

- **[CK2 Technical Reference](docs/CK2_TECHNICAL_REFERENCE.md)** - Detailed technical appendix:
  - Complete conditions/triggers reference
  - Complete effects/commands reference
  - Complete on_actions reference with scope documentation
  - All iterator scopes (any_*/random_*)
  - Advanced code examples (event chains, scripted triggers/effects, game rules)
  - Portrait DNA reference
  - Map modding quick reference

## Project Status

- Game version: CK2 v3.3.5.1 (final, frozen since September 2021)
- Research phase: Complete
- Next: AI-assisted mod generation tools

## Key Technical Facts

- **Encoding**: All CK2 files MUST use Windows-1252 (ANSI), never UTF-8
- **Folder spelling**: `localisation` (British spelling)
- **Stability**: Game version frozen, mods will never break from patches
- **Community**: Still active in 2026 with regular mod releases
