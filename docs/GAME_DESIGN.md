# Game Direction: LANCER Roguelite

## High Concept

A browser-based, single-player roguelite built around the mech-building and science-fiction identity of LANCER. A run is an expedition made of connected encounters. The player develops one pilot and commands one mech, makes route and reward decisions, and tries to complete the expedition before the mech or its resources give out.

The run structure takes inspiration from Pokerogue: quick-to-understand progression, a sequence of encounters, meaningful choices between battles, and replayability. Combat is tactical and turn-based, but intentionally much simpler than the full LANCER tabletop rules.

## Player Fantasy

The player is a pilot and their mech is the center of the experience. The appeal comes from:

- building one recognizable mech with a distinct combat identity;
- combining frame traits, weapons, systems, talents, and pilot skills;
- making turn-by-turn positioning and action decisions against AI-controlled enemies;
- using free-form actions and skill targeting to attempt creative solutions;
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

## Tactical Turn-Based Encounter

Combat takes place on a compact square grid. The tactical layer exists to make positioning, distance, terrain, and target choice matter, without reproducing all of LANCER's tabletop rules.

### Battlefield

The initial map model uses:

- one cell per unit;
- orthogonal movement, without diagonal steps;
- movement range measured in cells and path-checked around blocked terrain;
- weapon range measured with Manhattan distance;
- line of sight checked through the grid;
- simple cover modifiers;
- optional hazards and interactable objects.

No facing, complex elevation, multi-cell footprints, or physics simulation is required for the first version. These can be revisited after the core encounter is playable.

### Turn Structure

- Units act in initiative order.
- Each unit starts its turn with a small action-point budget; the proposed baseline is two points.
- Movement, a basic attack, a system/skill, or an interaction usually costs one point.
- More powerful actions may cost two points.
- The unit can combine actions while it has points remaining.
- Ending a turn advances to the next unit.

Exact costs and initiative formulas should be tuned through playtesting rather than copied wholesale from the tabletop rules.

### Action Types

The player has three complementary ways to express an action:

- **Standard action:** choose an available action from the menu, such as moving, attacking with an equipped weapon, defending, using a system, or interacting with the map.
- **Action Free:** describe an intended action in natural language or choose a contextual interaction. The request must be converted into a legal game action before it can resolve.
- **Free Target:** when using a skill, choose a conventional target or describe/select another target supported by that skill, such as a unit, map cell, or compatible object.

These are input methods, not separate combat systems. All requests pass through the same action resolver.

### Action Resolution and Dice

The combat engine owns validation, randomness, and consequences. A typical action follows this sequence:

1. Check that the encounter is active and the acting unit can act.
2. Resolve the action and target.
3. Validate costs, resources, range, line of sight, target type, and skill restrictions.
4. Build a dice check when the outcome is uncertain.
5. Roll and calculate the result.
6. Apply the effects permitted by the action definition.
7. Spend action points/resources and emit combat events.
8. Check for encounter completion and advance the turn when appropriate.

The initial general-purpose check is:

    1d20 + relevant stat + bonuses - penalties >= target number

The result records the die face, modifiers, total, target number, and outcome tier. Failure, success, and critical success are useful initial tiers; exact thresholds and critical rules remain open for balancing. Variable damage is also rolled by the engine.

### Skills and Target Rules

Each skill declares its costs, valid target categories, range, line-of-sight requirements, check type, modifiers, and effects.

Free Target only changes how the target is specified. It cannot expand a skill beyond its declared rules. For example, an electronic interference skill may affect an enemy system or a compatible map device if its definition allows both; it cannot disable any arbitrary object.

### Enemy AI

Start with deterministic, readable game logic. Enemy units evaluate legal actions based on distance, reachable positions, line of sight, expected damage, defensive value, current status, and simple behavior tags. Their intent can be shown before they act when doing so improves player decision-making.

Dialogue can be available in selected encounters. It may reveal intent or weaknesses, influence enemy behavior, trigger an alternate objective, or lead to surrender/retreat. Dialogue results must also be represented as explicit game effects.

### Optional Language Model Integration

A language model is an optional adapter for interpreting Action Free input, clarifying a Free Target, or producing contextual narration.

It may propose a structured action request, but the combat engine must validate it and decide the roll and result. The model cannot edit combat state, set dice results, bypass action requirements, invent unavailable targets, or determine damage directly.

The combat prototype must remain playable without an LLM. Contextual options and structured target selection provide a fallback implementation.

## Rewards and Recovery

After an encounter, offer a small set of meaningful choices. Potential reward categories:

- weapons or systems;
- license or talent progression;
- repair and resource recovery;
- temporary run-specific upgrades;
- currency or other deployment resources.

The reward economy and exact rules are not yet defined.

## Run Result and Long-Term Progression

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
- **Combat state:** map, turn order, player mech, enemy units, positions, action points, statuses, and encounter objectives.

These boundaries are conceptual and should be validated against the first playable implementation.

## MVP — First Playable Run

Keep the first milestone intentionally small:

1. One pilot and one player-controlled mech.
2. One compact tactical map with simple terrain.
3. A battle screen with turn order, action points, and a clear action menu.
4. Movement, one weapon attack, one defensive action, and one skill.
5. A simple d20 check with visible modifiers and result breakdown.
6. Basic AI behavior for one or two enemy archetypes.
7. Action Free and Free Target routed through the same validator, initially with contextual/structured fallback input.
8. A short sequence of encounters.
9. A first contextual dialogue choice with a concrete gameplay consequence.
10. A simple reward choice and basic repair/resource handling between encounters.
11. Victory and defeat states with a run summary.

The MVP is successful when a player can start a run, understand the tactical rules without reading a rulebook, make meaningful positioning and build choices, complete multiple encounters, and understand why the run succeeded or failed.

## Suggested Implementation Boundaries

- **Pilot/Mech domain:** reusable character and loadout data, building on the current sheet.
- **Run domain:** run generation, encounter sequence, route choices, rewards, and run lifecycle.
- **Combat domain:** turn order, map queries, movement, action validation, dice, damage/effects, enemy decision logic, and encounter resolution.
- **Dialogue domain:** contextual dialogue nodes, available responses, and explicit gameplay effects.
- **Intent adapter:** optional natural-language interpretation that produces candidate structured actions but cannot mutate game state.
- **Content catalog:** frames, weapons, systems, talents, enemies, dialogue, terrain, maps, rewards, and events as data.
- **Presentation:** hangar, deployment map, tactical battle screen, target selection, dialogue choices, reward/recovery screens, and run summary.

Keep content data-driven where practical. Avoid coupling combat and dialogue rules directly to React components.

## Open Design Questions

These should be decided through small prototypes rather than assumed up front:

- Which LANCER statistics should affect attack, defense, movement, and technical checks?
- What are the final action-point costs and initiative formula?
- Which terrain types and environmental interactions create the most interesting decisions?
- Should dialogue choices be available in every encounter or only special encounters?
- Which resources persist between encounters?
- What, if anything, carries over permanently between runs?
- How long should a typical run last?
- How should branching routes and encounter difficulty be generated?

## Non-Goals for the First Milestone

- Full implementation of every LANCER rule and sourcebook option.
- Full physics simulation, complex elevation, facing, or reaction chains.
- Controlling a squad or multiple player mechs.
- Multiplayer, online accounts, or competitive ranking.
- An unconstrained generative AI deciding combat outcomes.
- Large-scale procedural generation before the core loop is proven.

## Current Repository Status

The repository currently contains a React + TypeScript character-sheet SPA with pilot/mech editing, local autosave, JSON import/export, and a small data catalog. It does not yet implement the run loop, tactical combat, enemy AI, free-action resolution, dialogue encounters, or roguelite progression. Treat this document as the intended product direction, not a claim about existing functionality.
