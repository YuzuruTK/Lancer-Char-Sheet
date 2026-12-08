# Game Direction: LANCER Roguelite

## High Concept

A browser-based, single-player roguelite built around the mech-building and science-fiction identity of LANCER. A run is an expedition made of connected encounters. The player develops one pilot and commands one mech, makes route and reward decisions, and tries to complete the expedition before the mech or its resources give out.

The run structure takes inspiration from Pokerogue: quick-to-understand progression, a sequence of encounters, meaningful choices between battles, and replayability. Combat itself should be much simpler than the full LANCER tabletop rules.

## Player Fantasy

The player is a pilot and their mech is the center of the experience. The appeal comes from:

- building one recognizable mech with a distinct combat identity;
- combining frame traits, weapons, systems, talents, and pilot skills;
- making clear turn-by-turn decisions against AI-controlled enemies;
- using dialogue choices to influence encounters and their outcomes;
- adapting the build with rewards found during the run;
- pushing the same mech through increasingly difficult missions.

## Core Run Structure

Hangar → Deployment Map → Encounter → Reward/Recovery → Route Choice → Next Encounter → Run Result

The player controls one mech only. There is no squad-management layer in the planned core experience.

A run can end in victory, defeat, or retreat. Exact run length and permanent progression are still to be determined.

### Hangar

- Select or create a pilot.
- Select an initial frame and starting equipment.
- Review the mech's statistics, actions, and available resources.
- Confirm deployment.

### Deployment Map

- Present a sequence or branching path of encounter nodes.
- Communicate encounter risk and reward before committing.
- Mix combat with recovery, supply, dialogue, or narrative/event nodes where appropriate.

### Turn-Based Encounter

Combat should be straightforward and menu-driven, with the readability of a classic Pokémon-style battle:

1. The player sees the current situation and the enemy's state or intent.
2. The player chooses an action from a small, clear menu.
3. The player's mech performs the action and the result is shown immediately.
4. The AI-controlled opponent responds.
5. Turns continue until a clear encounter condition is met.

Possible action categories include:

- **Attack:** use an equipped weapon or offensive action.
- **Systems:** activate a mech system or tactical ability.
- **Defend/Recover:** mitigate damage or restore a limited resource, when available.
- **Dialogue:** choose a contextual response to communicate with, threaten, deceive, negotiate with, or learn about an AI-controlled opponent.

The initial combat prototype should avoid complex grid movement, line-of-sight simulation, facing, and tabletop action-economy rules. Range and positioning can be represented through simple states or encounter modifiers if needed, rather than a full tactical map.

### Dialogue Choices and AI

Dialogue is an additional gameplay system, not a replacement for combat. During selected encounters, the player may choose from a small set of responses. These choices can:

- reveal enemy intent, weaknesses, or background;
- provoke, distract, intimidate, or negotiate with an opponent;
- alter enemy behavior or the next turn;
- unlock an alternate route, reward, surrender, or non-combat resolution.

The AI should be deterministic and understandable in the first implementation. Dialogue options should be authored for encounter context and resolve through explicit game rules; do not depend on an unconstrained language model to determine core combat outcomes. The term AI in the MVP refers primarily to game-controlled enemy behavior.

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
- **Mech configuration:** the single frame and equipment currently assembled.
- **Run state:** current encounter, route, rewards, temporary upgrades, and run resources.
- **Combat state:** player mech, enemy units, turns, statuses, selected actions, and encounter objectives.

These boundaries are conceptual and should be validated against the first playable implementation.

## MVP — First Playable Run

Keep the first milestone intentionally small:

1. One pilot and one player-controlled mech.
2. A simple battle screen with a clear action menu.
3. A small set of attacks, defensive actions, and mech abilities.
4. Basic AI behavior for one or two enemy archetypes.
5. A short sequence of encounters.
6. A first contextual dialogue choice with a concrete gameplay consequence.
7. A simple reward choice and basic repair/resource handling between encounters.
8. Victory and defeat states with a run summary.

The MVP is successful when a player can start a run, understand the battle menu without reading a rulebook, make meaningful choices, complete multiple encounters, and understand why the run succeeded or failed.

## Suggested Implementation Boundaries

- **Pilot/Mech domain:** reusable character and loadout data, building on the current sheet.
- **Run domain:** run generation, encounter sequence, route choices, rewards, and run lifecycle.
- **Combat domain:** turn order, action selection, damage/effects, enemy decision logic, and encounter resolution.
- **Dialogue domain:** contextual dialogue nodes, available responses, and explicit gameplay effects.
- **Content catalog:** frames, weapons, systems, talents, enemies, dialogue, rewards, and events as data.
- **Presentation:** hangar, deployment map, battle screen, dialogue choices, reward/recovery screens, and run summary.

Keep content data-driven where practical. Avoid coupling combat and dialogue rules directly to React components.

## Open Design Questions

These should be decided through small prototypes rather than assumed up front:

- Which LANCER statistics should directly affect the simplified combat rules?
- Should dialogue choices be available in every encounter or only special encounters?
- Which resources persist between encounters?
- What, if anything, carries over permanently between runs?
- How long should a typical run last?
- How should branching routes and encounter difficulty be generated?

## Non-Goals for the First Milestone

- Full implementation of every LANCER rule and sourcebook option.
- Grid-based tactical simulation or full tabletop action economy.
- Controlling a squad or multiple player mechs.
- Multiplayer, online accounts, or competitive ranking.
- An unconstrained generative AI deciding combat outcomes.
- Large-scale procedural generation before the core loop is proven.

## Current Repository Status

The repository currently contains a React + TypeScript character-sheet SPA with pilot/mech editing, local autosave, JSON import/export, and a small data catalog. It does not yet implement the run loop, turn-based combat, enemy AI, dialogue encounters, or roguelite progression. Treat this document as the intended product direction, not a claim about existing functionality.
