# LANCER: Roguelite

A browser-based, run-based mech RPG inspired by Pokerogue's replayable structure, set in the universe and combat fantasy of LANCER.

Create a pilot, configure a single mech, deploy into a sequence of encounters, adapt your build, and see how far you can get before the run ends. The goal is to translate LANCER's identity — pilots, licenses, frames, weapons, systems, and memorable mech designs — into an accessible browser game.

> **Project direction:** this repository currently contains the foundations of a LANCER character-sheet app. The roguelite game described here is the intended evolution; the run loop and combat game are not implemented yet.

## Core Experience

- **Run-based progression:** each expedition is a sequence of encounters with escalating pressure, rewards, and meaningful decisions.
- **One pilot, one mech:** the player builds and controls a single mech throughout each encounter.
- **Mech building:** choose a frame and assemble weapons and systems around a combat style.
- **Tactical turn-based combat:** battles take place on a lightweight 2D grid with movement, weapon range, cover, line of sight, and enemy intent.
- **Dice-based resolution:** uncertain actions are resolved by the game engine using checks, modifiers, and target numbers.
- **Flexible actions:** players can choose regular menu actions, describe an **Action Free**, or use **Free Target** when a skill supports more than one kind of target.
- **Dialogue choices:** encounters can include contextual dialogue options that influence an enemy's response, reveal information, change the encounter, or open alternative outcomes.
- **Adaptation between battles:** use rewards and available resources to repair, refit, or change your approach.
- **Replayability:** varied routes, encounter compositions, rewards, and build paths make each run feel different.

Pokerogue is a reference for the run structure and replayability, not for copied assets, branding, creatures, or systems. The game should retain LANCER's own setting, terminology, and mech-building identity.

## Current Prototype

The existing application is a browser-based character-sheet SPA. It is the starting point for the pilot and mech-building layer, not yet the roguelite game.

### Implemented foundation

- **Pilot sheet:** name/callsign/background, License Level, GRIT, mech skills (Hull, Agility, Systems, Engineering), triggers, talents with rank progression, and licenses.
- **Mech sheet:** frame selection with manufacturer filter, derived stats (HP, Armor, Speed, Evasion, E-Defense, Heat Cap, Repair Cap, Save Target, Tech Attack, Sensors), SP tracker, weapon loadout, and systems loadout.
- **Autosave:** changes persist automatically to browser localStorage (lancer-character-sheet).
- **Export/import:** full character data can be exported to and imported from JSON.
- **Derived stats:** pilot and mech stats are calculated at runtime rather than persisted.

### Current data catalog

Game data currently lives in src/data/:

- frames.json — 14 frames across GMS, IPS-N, SSC, Harrison Armory, and HORUS.
- talents.json — 16 pilot talents with three-rank descriptions.
- weapons.json — 13 weapons across manufacturers.
- systems.json — 12 mech systems.
- licenses.json — 13 manufacturer licenses.

Catalog coverage is prototype data and should not be treated as a complete LANCER compendium.

## Intended Gameplay Loop

1. **Prepare:** choose or create a pilot and configure the single starting mech.
2. **Deploy:** enter a run with a defined objective and a sequence of combat or event nodes.
3. **Encounter:** fight AI-controlled opponents on a compact tactical map.
4. **Act:** move, attack, use systems, interact with the battlefield, or attempt a contextual free action.
5. **Choose:** use dialogue options where available to influence enemy behavior or encounter outcomes.
6. **Recover and adapt:** collect rewards, manage repairs/resources, and adjust the mech before the next encounter.
7. **Conclude the run:** victory, retreat, or defeat ends the expedition; longer-term progression may provide new starting options and goals.

The exact encounter types, reward economy, run length, and permanent progression remain open design decisions.

## Combat Direction

Combat uses a small, data-driven TypeScript rules engine, separate from React and the visual presentation.

- **Tactical map:** a square grid with simple movement, range, blocking terrain, cover, line of sight, hazards, and interactable objects.
- **Single player mech:** the player controls one unit; encounters may contain multiple enemy units.
- **Compact turns:** units act in initiative order with a small action-point budget. The initial proposal is two points per turn, with common actions costing one point.
- **Unified action resolution:** regular menu actions, enemy actions, Action Free, and skill targeting pass through the same validation and resolution pipeline.
- **Dice checks:** the engine rolls for uncertain outcomes and records the roll, modifiers, target number, and result. The initial design uses a d20 plus modifiers against a target number; details remain tunable.
- **Skills and Free Target:** skills declare legal target types, range, costs, checks, and effects. Free Target changes how the player specifies a target, not what the skill is allowed to do.
- **Enemy AI:** start with readable, deterministic rules that choose from legal actions and expose understandable intent.
- **Optional LLM:** a future interpreter may translate natural language into a candidate action request or help narrate results. It cannot roll dice, modify combat state, bypass validation, or decide outcomes.

See [docs/COMBAT_ARCHITECTURE.md](docs/COMBAT_ARCHITECTURE.md) for the proposed modules, state model, action pipeline, tactical map rules, and implementation order.

## Initial Development Priorities

1. Define the smallest playable run: one pilot, one mech, a short sequence of encounters, and a clear win/lose condition.
2. Separate the existing character-sheet model from run state and combat state.
3. Implement the combat domain: grid queries, turns, action validation, dice checks, and effects.
4. Build a small tactical encounter with one player mech and basic enemy AI.
5. Add a first skill that supports flexible targeting and a contextual Action Free interaction.
6. Implement a small, coherent set of frames, weapons, systems, enemies, and rewards.
7. Add run progression, repair, and a basic between-encounter flow.
8. Expand content and replayability only after the core loop is fun and stable.

## Tech Stack

- React 18 + TypeScript
- Vite
- Zustand
- TailwindCSS
- Zod

The current stack is retained as the starting point. The combat rules should remain plain TypeScript modules so they can be tested without rendering React components.

## Development

    npm install
    npm run dev

## Build

    npm run build
    npm run preview

- Framework preset: Vite
- Build command: npm run build
- Build output directory: dist

## Design Principles

- **Browser-first:** no desktop installation should be required to play.
- **Tactical, not cumbersome:** position and terrain should create meaningful decisions without reproducing the full tabletop ruleset.
- **Engine-owned outcomes:** dice, validation, costs, damage, and status changes belong to deterministic game rules, not UI components or generated text.
- **Meaningful builds:** frames, licenses, weapons, systems, and pilot choices should create distinct play styles.
- **One-mech focus:** depth comes from configuring and piloting one machine, not managing a squad.
- **Creative but bounded actions:** players can describe unusual ideas, while the engine checks them against the map, skill definitions, and combat rules.
- **Dialogue as gameplay:** choices in conversations should have understandable consequences, not be decorative flavor text.
- **Original expression:** use Pokerogue as a structural reference, not as a source of copied assets, branding, or content.
