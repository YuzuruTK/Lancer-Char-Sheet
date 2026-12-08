# Game Direction: LANCER Roguelite

## High Concept

A browser-based, single-player roguelite built around the tactical mech combat and character-building identity of LANCER. A run is an expedition made of connected encounters. The player develops a pilot, configures a mech, makes route and reward decisions, and tries to complete the expedition before the build or resources collapse.

The replayable run structure takes inspiration from Pokerogue. The game should not reproduce Pokerogue's creatures, assets, terminology, interface, or progression systems wholesale.

## Player Fantasy

The player is a pilot preparing a mech for a dangerous deployment. The appeal comes from:

- assembling a mech with a clear tactical identity;
- combining frame traits, weapons, systems, talents, and pilot skills;
- solving tactical encounters through positioning and resource decisions;
- adapting a build with rewards found during the run;
- pushing a promising build through increasingly difficult missions.

## Core Run Structure

A run should follow this broad sequence:

Hangar → Deployment → Encounter → Reward/Recovery → Route Choice → Next Encounter → Run Result

A run can end in victory, defeat, or retreat. The exact length and structure are still to be determined.

### Hangar

- Select or create a pilot.
- Select an initial frame and starting equipment.
- Review the mech's derived statistics and available resources.
- Confirm the deployment.

### Deployment Map

- Present a sequence or branching path of encounter nodes.
- Communicate encounter risk and reward before committing.
- Mix combat with recovery, supply, or narrative/event nodes where appropriate.

### Tactical Encounter

The battlefield is grid-based and turn-based, with emphasis on the tactical decisions associated with LANCER:

- movement, positioning, and terrain;
- weapon ranges and attack resolution;
- heat, structure, and other relevant mech resources;
- frame traits, systems, and pilot abilities;
- enemy intent and readable threat information.

The first playable version should implement a deliberately small subset of these rules rather than attempting full rules coverage immediately.

### Rewards and Recovery

After an encounter, offer a small set of meaningful choices. Potential reward categories:

- weapons or systems;
- license or talent progression;
- repair and resource recovery;
- temporary run-specific upgrades;
- currency or other deployment resources.

The reward economy and exact rules are not yet defined.

### Run Result and Long-Term Progression

A completed or failed run should provide a clear summary. Permanent progression is a possibility, but should not undermine the importance of tactical decisions and build quality within an individual run. The scope of meta-progression remains open.

## Buildcraft

The existing character-sheet prototype provides a starting point for:

- pilot identity and background;
- mech skills and triggers;
- talents and licenses;
- mech frames and derived statistics;
- weapon and system loadouts.

For the roguelite, distinguish between:

- **Pilot data:** identity and progression that may persist between runs.
- **Mech configuration:** the frame and equipment currently assembled.
- **Run state:** current encounter, route, rewards, temporary upgrades, and run resources.
- **Combat state:** units, positions, turns, statuses, terrain, and encounter objectives.

These boundaries are conceptual and should be validated against the first playable implementation.

## MVP — First Playable Run

Keep the first milestone intentionally small:

1. One pilot and one starting mech configuration.
2. A compact battlefield with movement and a few terrain rules.
3. A small selection of player actions and enemy behaviors.
4. One or two enemy archetypes.
5. A short sequence of encounters.
6. A simple reward choice between encounters.
7. Basic repair/resource handling.
8. Victory and defeat states with a run summary.

The MVP is successful when a player can start a run, make meaningful tactical decisions, complete multiple encounters, and understand why the run succeeded or failed.

## Suggested Implementation Boundaries

- **Pilot/Mech domain:** reusable character and loadout data, building on the current sheet.
- **Run domain:** run generation, encounter sequence, route choices, rewards, and run lifecycle.
- **Combat domain:** deterministic turn resolution, battlefield state, actions, targeting, and enemy behavior.
- **Content catalog:** frames, weapons, systems, talents, enemies, maps, and events as data.
- **Presentation:** hangar, deployment map, tactical battlefield, reward/recovery screens, and run summary.

Keep content data-driven where practical. Avoid coupling combat rules directly to React components.

## Open Design Questions

These should be decided through small prototypes rather than assumed up front:

- How closely should combat follow the full LANCER rules, versus a streamlined ruleset?
- Is the player controlling one mech or a small squad?
- Are runs solo, or is co-op a future goal?
- How long should a typical run last?
- Which resources persist between encounters?
- What, if anything, carries over permanently between runs?
- How should branching routes and encounter difficulty be generated?

## Non-Goals for the First Milestone

- Full implementation of every LANCER rule and sourcebook option.
- Complete compendium coverage.
- Multiplayer, online accounts, or competitive ranking.
- Large-scale procedural generation before the tactical core is proven.

## Current Repository Status

The repository currently contains a React + TypeScript character-sheet SPA with pilot/mech editing, local autosave, JSON import/export, and a small data catalog. It does not yet implement the run loop, tactical combat, encounter generation, or roguelite progression. Treat this document as the intended product direction, not a claim about existing functionality.
