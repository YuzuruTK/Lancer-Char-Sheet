# LANCER: Roguelite

A browser-based, run-based mech RPG inspired by Pokerogue's replayable structure, set in the universe and combat fantasy of LANCER.

Create a pilot, configure a single mech, deploy into a sequence of encounters, adapt your build, and see how far you can get before the run ends. The goal is to translate LANCER's identity — pilots, licenses, frames, weapons, systems, and memorable mech designs — into an accessible browser game.

> **Project direction:** this repository currently contains the foundations of a LANCER character-sheet app. The roguelite game described here is the intended evolution; the run loop and combat game are not implemented yet.

## Core Experience

- **Run-based progression:** each expedition is a sequence of encounters with escalating pressure, rewards, and meaningful decisions.
- **One pilot, one mech:** the player builds and controls a single mech throughout each encounter.
- **Mech building:** choose a frame and assemble weapons and systems around a combat style.
- **Simple turn-based combat:** readable, menu-driven battles inspired by classic monster-battler RPGs, with AI-controlled opponents.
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
3. **Encounter:** fight AI-controlled opponents in simple, menu-driven turn-based battles.
4. **Choose:** use combat actions or contextual dialogue options to influence the encounter.
5. **Recover and adapt:** collect rewards, manage repairs/resources, and adjust the mech before the next encounter.
6. **Conclude the run:** victory, retreat, or defeat ends the expedition; longer-term progression may provide new starting options and goals.

The exact encounter types, reward economy, run length, and permanent progression remain open design decisions.

## Initial Development Priorities

1. Define the smallest playable run: one pilot, one mech, a short sequence of encounters, and a clear win/lose condition.
2. Separate the existing character-sheet model from run state and combat state.
3. Implement a simple turn-based battle loop with a small action menu and basic enemy AI.
4. Add a first dialogue-choice interaction that can affect an encounter.
5. Implement a small, coherent set of frames, weapons, systems, enemies, and rewards.
6. Add run progression, repair, and a basic between-encounter flow.
7. Expand content and replayability only after the core loop is fun and stable.

## Tech Stack

- React 18 + TypeScript
- Vite
- Zustand
- TailwindCSS
- Zod

The current stack is retained as the starting point. Architecture and dependencies may evolve as the game takes shape.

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
- **Readable combat:** prioritize clear turns, action choices, enemy intent, and feedback over complex tactical simulation.
- **Meaningful builds:** frames, licenses, weapons, systems, and pilot choices should create distinct play styles.
- **One-mech focus:** depth comes from configuring and piloting one machine, not managing a squad.
- **Dialogue as gameplay:** choices in conversations should have understandable consequences, not be decorative flavor text.
- **Original expression:** use Pokerogue as a structural reference, not as a source of copied assets, branding, or content.
