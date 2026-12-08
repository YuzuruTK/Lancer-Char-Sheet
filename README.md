# LANCER: Roguelite

A browser-based, run-based tactical mech RPG inspired by the replayable structure of Pokerogue, set in the universe and combat fantasy of LANCER.

Build a pilot, configure a mech, deploy into a sequence of encounters, adapt your loadout, and see how far your squad can push before the run ends. The goal is to translate the identity of LANCER — pilots, licenses, frames, weapons, systems, and tactical grid combat — into a focused single-player browser experience.

> **Project direction:** this repository currently contains the foundations of a LANCER character-sheet app. The roguelite game described here is the intended evolution of the project; the complete run loop and combat game are not implemented yet.

## Core Experience

- **Run-based progression:** each expedition is a sequence of encounters with escalating pressure, rewards, and meaningful decisions.
- **Pilot identity:** create and develop a pilot through skills, triggers, talents, and license progression.
- **Mech building:** choose a frame and assemble weapons and systems around a combat role.
- **Tactical encounters:** battles should preserve the positioning, movement, terrain, and action-economy decisions that make LANCER combat distinct.
- **Adaptation between battles:** use rewards and available resources to repair, refit, or change your approach before deploying again.
- **Replayability:** procedural encounter composition and varied build paths should make each run feel different.

The design should take inspiration from Pokerogue's fast, readable run structure and replayability, while keeping LANCER's own setting, terminology, tactical identity, and original presentation.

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

1. **Prepare:** choose or create a pilot and configure the starting mech.
2. **Deploy:** enter a run with a defined objective and a sequence of combat or event nodes.
3. **Encounter:** fight tactical battles using mech movement, weapons, systems, terrain, and pilot abilities.
4. **Recover and choose:** collect rewards, manage repairs/resources, and choose the next route or encounter.
5. **Develop the build:** unlock or acquire options that change how the mech performs during the current run.
6. **Conclude the run:** victory, retreat, or defeat ends the expedition; longer-term progression can provide new starting options and goals.

This loop is a design target. Exact encounter types, reward economy, run length, permanent progression, and multiplayer scope remain open design decisions.

## Initial Development Priorities

1. Define the smallest playable run: pilot, one mech, a short sequence of encounters, and a clear win/lose condition.
2. Separate the existing character-sheet model from the new run state and combat state.
3. Build a readable tactical battlefield suitable for desktop and mobile browsers.
4. Implement a small, coherent set of frames, weapons, systems, enemies, and encounter maps.
5. Add run progression, rewards, repair, and a basic between-encounter flow.
6. Expand content and replayability only after the core loop is fun and stable.

## Tech Stack

- React 18 + TypeScript
- Vite
- Zustand
- TailwindCSS
- Zod

The current stack is retained as the starting point. Architecture and dependencies may evolve as the tactical game takes shape.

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
- **Tactical clarity:** show threat, range, movement, line of sight, and effects clearly.
- **Meaningful builds:** frames, licenses, weapons, systems, and pilot choices should create distinct play styles.
- **Short feedback loops:** keep deployment, encounters, rewards, and decisions readable and satisfying.
- **Original expression:** use Pokerogue as a structural reference, not as a source of copied assets, branding, or content.
