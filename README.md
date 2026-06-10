# LANCER Character Sheet

A browser-based character sheet SPA for the LANCER TTRPG system.

## Tech Stack
- React 18 + TypeScript
- Vite (build tool)
- Zustand (state management)
- TailwindCSS (styling)
- Zod (validation ready)

## Features
- **Pilot tab**: Name/callsign/background, License Level, GRIT, Mech Skills (Hull/Agility/Systems/Engineering), Triggers, Talents with rank progression, Licenses
- **Mech tab**: Frame selection with manufacturer filter, live derived stats (HP, Armor, Speed, Evasion, E-Defense, Heat Cap, Repair Cap, Save Target, Tech Attack, Sensors), SP tracker, Weapon loadout, Systems loadout
- **Autosave**: All changes persist to localStorage automatically (`lancer-character-sheet` key)
- **Export/Import**: Full JSON export/import via browser download
- **Derived stats**: All pilot and mech stats calculated at runtime, never persisted

## Dev
```
npm install
npm run dev
```

## Build & Deploy
```
npm run build
```
- Framework Preset: Vite
- Build Command: `npm run build`
- Build Output Directory: `dist`

## Data Files
All game data is in `src/data/`:
- `frames.json` — 14 frames (GMS, IPS-N, SSC, Harrison Armory, HORUS)
- `talents.json` — 16 pilot talents with 3-rank descriptions
- `weapons.json` — 13 weapons across all manufacturers
- `systems.json` — 12 mech systems
- `licenses.json` — 13 manufacturer licenses
