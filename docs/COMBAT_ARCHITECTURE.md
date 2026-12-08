# Combat Architecture

## Purpose

Define a small, tactical, turn-based combat foundation for the LANCER roguelite. The player commands one mech; enemies are controlled by game AI. The architecture supports regular menu actions, free-form actions, and flexible skill targeting without making a language model a requirement for combat.

This is a proposed architecture for the first playable implementation, not a description of code that already exists.

## Design Goals

- Keep the rules engine small, deterministic when given the same state and random seed, and independent from React.
- Use a lightweight 2D tactical grid for movement, weapon range, cover, line of sight, and interactable terrain.
- Resolve every action through the same validation and execution pipeline.
- Roll dice for uncertain outcomes. The game engine, never the UI or an LLM, owns rolls and consequences.
- Let the player describe an Action Free or choose a Free Target without allowing those inputs to bypass skill rules.
- Keep the player focused on one mech. Multiple enemy units are allowed.
- Store units, weapons, skills, maps, and encounters as data wherever practical.

## Scope for the First Version

### Included

- A square, tile-based combat map.
- One player-controlled mech and one or more enemy units.
- Turn order and a small action-point budget.
- Movement, weapon attacks, systems/skills, defense, and interaction with map objects.
- Range, blocking terrain, line of sight, and simple cover.
- Dice checks for actions with uncertain outcomes.
- Basic enemy behavior driven by visible intent and tactical rules.
- A unified action resolver for regular actions and free-form requests.
- Combat outcomes that feed into the roguelite run: victory, defeat, retreat, rewards, and repair.

### Deliberately excluded initially

- Full tabletop LANCER rules and every action/equipment option.
- Facing, complex elevation, multi-tile mech footprints, physics simulation, and elaborate reaction chains.
- Multiplayer and network-authoritative combat.
- An LLM being required to start or complete a battle.

These can be added later without making them prerequisites for the first playable loop.

## Runtime Architecture

Keep the runtime divided into four practical areas:

1. **Presentation** — React screens, map rendering, action menus, target selection, combat log, and animations.
2. **Game state** — Zustand stores the current application and run snapshot. UI components dispatch commands; they do not directly edit combat entities.
3. **Combat domain** — plain TypeScript rules for turns, map queries, action validation, dice, damage, statuses, and encounter completion.
4. **Content** — data definitions for units, weapons, systems, skills, terrain, encounters, and enemy behavior.

An optional **Intent Adapter** can sit between player text and the combat command interface. It is an input adapter, not part of the rules engine.

### Suggested module boundaries

| Module | Responsibility |
|---|---|
| combat/turns | Round, active unit, turn order, action points |
| combat/map | Grid coordinates, movement cost, range, terrain, cover, line of sight |
| combat/actions | Action definitions, costs, requirements, and validation |
| combat/targeting | Unit, cell, object, and free-target resolution |
| combat/checks | Dice rolls, modifiers, target numbers, and result tiers |
| combat/effects | Damage, repair, statuses, forced movement, and other state changes |
| combat/ai | Enemy intent and action selection |
| combat/resolution | Orchestrates validation, rolls, effects, and combat events |
| run | Encounter sequence, rewards, repairs, route, and run lifecycle |
| content | Data-only catalogs for equipment, skills, units, maps, and encounters |

### Suggested folder layout

This is a target organization, not a requirement to move all existing files at once:

    src/
      game/
        domain/
          combat/
            types.ts
            turns.ts
            map.ts
            actions.ts
            targeting.ts
            checks.ts
            effects.ts
            ai.ts
            resolver.ts
          run/
            runState.ts
            progression.ts
          shared/
            random.ts
            events.ts
        content/
          enemies/
          encounters/
          maps/
          skills/
          terrain/
          weapons/
        adapters/
          intentInterpreter.ts
      stores/
        combatStore.ts
        runStore.ts
      features/
        battle/
          components/
          hooks/
          screens/

Avoid creating a class hierarchy for every weapon, enemy, or skill. Prefer typed data definitions plus a small set of reusable effect handlers.

## Core Combat State

Keep combat state separate from pilot identity, mech configuration, and the longer-lived run state.

A minimal combat snapshot needs:

- **Encounter:** ID, objective, round, phase, map, and completion status.
- **Units:** ID, side, position, current HP/heat/resources, statuses, stats, and loadout references.
- **Turn state:** initiative order, active unit, and remaining action points.
- **Map state:** dimensions, terrain cells, cover, hazards, and interactable objects.
- **Combat log/events:** actions attempted, rolls made, effects applied, and outcome messages.

Use stable IDs to refer to units, skills, weapons, map objects, and encounters. Do not store React component state inside the domain model.

## Tactical Map

Use a simple square grid. Every unit occupies one cell in the first version.

Each cell can have a small set of properties:

- blocked: cannot be entered and blocks line of sight.
- cover: provides a defensive modifier when the attack path is meaningfully obstructed.
- hazard: applies a defined effect when entered or when a unit ends its turn there.
- interactable: references an object that can be targeted by an action.

Keep geometry consistent and easy to test:

- Movement is orthogonal in the initial version; no diagonal movement.
- Movement range is measured in cells and checked with pathfinding around blocked cells.
- Weapon range uses Manhattan distance.
- Line of sight uses a grid ray between attacker and target; blocking terrain interrupts it.
- Cover is a small, explicit modifier determined by the cells between the attacker and target.

The map rules should be implemented as pure queries, such as getReachableCells, getDistance, and hasLineOfSight. The renderer only visualizes their results.

## Turn and Action Economy

Use a compact action-point model rather than implementing the full tabletop action economy.

A practical starting rule:

- Units act in initiative order.
- Each unit receives **2 action points per turn**.
- Standard movement, a basic attack, a system/skill, or an interact action usually costs 1 point.
- A powerful action may cost 2 points.
- A unit may move and attack in the same turn if it has enough points.
- Ending a turn discards unused points and advances to the next unit.
- Reactions and interrupt chains are out of scope for the first version.

Action costs belong to action definitions, not UI button logic. Exact values can be tuned through playtesting.

## Unified Action Pipeline

All player actions, enemy actions, and interpreted free actions use one command shape and one resolver.

    type ActionRequest = {
      actorId: string;
      actionId: string;
      target?: TargetSpec;
      parameters?: Record<string, unknown>;
      source: "menu" | "free-action" | "enemy-ai";
    };

    type TargetSpec =
      | { kind: "unit"; unitId: string }
      | { kind: "cell"; x: number; y: number }
      | { kind: "object"; objectId: string }
      | { kind: "free"; description: string };

    type ActionResolution = {
      accepted: boolean;
      events: CombatEvent[];
      failureReason?: string;
    };

The resolver follows this sequence:

1. Confirm the encounter is active and the actor can act.
2. Resolve the requested action and target.
3. Validate action requirements: resources, action points, range, line of sight, target type, and skill restrictions.
4. Determine whether a dice check is required and calculate its modifiers and target number.
5. Roll using the game's random source.
6. Apply only effects permitted by the action definition and the result.
7. Spend resources/action points and emit combat events.
8. Update encounter completion and pass control to the next unit when appropriate.

Invalid actions do not consume action points unless a specific rule explicitly says otherwise. The UI displays the validation reason so the player understands why an action was unavailable.

## Dice and Checks

The first version should use one general-purpose check rather than many unrelated resolution systems:

    1d20 + relevant stat + bonuses - penalties >= target number

The engine builds the check from the action definition and current state. For example, an attack may use a pilot/mech accuracy stat, weapon modifiers, target evasion, and cover. A technical skill may use Systems or a skill-specific modifier.

A check result should record:

- die result;
- each modifier and its source;
- final total;
- target number;
- outcome tier;
- whether the roll was a critical result, if the chosen rules define one.

Represent outcome tiers explicitly (for example, failure, success, and critical success). Individual actions define what each tier means. Damage rolls, if an action has variable damage, are also performed by the engine.

Use an injectable random-number source. Production uses a normal random source; tests can use a seeded or scripted source to verify exact outcomes. Never accept a final roll or outcome from the browser UI or an LLM.

The initial d20 formula is a simple baseline. Exact stats, target-number bands, critical rules, and any advantage/disadvantage dice can be balanced after a playable prototype exists.

## Skills and Free Targeting

A skill definition should declare its legal use rather than hard-code its behavior into a screen:

- action-point and resource cost;
- valid target categories (self, unit, cell, object, or area);
- range and line-of-sight requirements;
- check type and modifiers;
- effects for each outcome tier;
- optional tags such as electronic, explosive, repair, control, or dialogue.

**Free Target** changes how the player specifies the target; it does not change what the skill is allowed to affect. The target resolver converts the selection into concrete unit IDs, cell coordinates, or object IDs, then the normal validator checks legality.

A skill can therefore have multiple valid uses when its definition permits them. For example, an electronic interference skill might target an enemy unit's systems or a compatible map device. It cannot arbitrarily disable an unrelated target simply because the player describes it.

## Action Free and Optional LLM Support

**Action Free** accepts a short natural-language description. It can be implemented in two stages:

1. Without an LLM, offer a small set of contextual interactions and let the player enter a target or parameter.
2. Optionally add an intent interpreter that maps free text to one or more candidate ActionRequest objects.

The interpreter may identify intent, suggest a legal action, clarify an ambiguous target, and provide narrative phrasing. It must not:

- edit combat state directly;
- choose or falsify dice results;
- bypass action costs, range, line of sight, target restrictions, or skill effects;
- invent weapons, skills, map objects, or outcomes that are not present in game data.

If the description cannot be mapped to a legal action, ask the player to clarify or show why the attempt is not possible. A free action should resolve through the same action pipeline as a menu action.

## Enemy AI

Start with readable, deterministic decision rules. Each enemy evaluates a small set of candidate actions and scores them using:

- whether a target is valid and reachable;
- expected damage or defensive value;
- range and line of sight;
- current HP, heat, and status effects;
- encounter objective and simple behavior tags (aggressive, defensive, support, controller).

The AI selects the highest-scoring legal action, with a deterministic tie-breaker where possible. Show a concise intent such as "closing distance", "targeting the player", or "charging a system" before the enemy acts when that information is appropriate.

Do not use a generative model to decide enemy rolls or apply damage.

## UI Responsibilities

The battle UI should present:

- tactical grid and unit positions;
- active unit, turn order, and remaining action points;
- player mech and enemy status;
- selected action, legal movement cells, reachable targets, and range/line-of-sight feedback;
- standard action menu;
- **Action Free** input;
- skill selection followed by conventional targeting or **Free Target**;
- dice breakdown and clear result messages;
- combat log and encounter objective.

The UI asks the domain layer for legal actions and previews; it does not independently calculate combat rules.

## Relationship to the Roguelite Run

Combat should be reusable and unaware of the full run map. It receives an encounter definition and the participating units, then returns an encounter result and relevant events.

The run layer consumes that result to:

- award rewards;
- apply persistent damage or repairs according to run rules;
- unlock the next route or event;
- end the run on victory, defeat, or retreat.

This keeps tactical combat isolated from hangar, route selection, and between-encounter screens.

## Implementation Order

1. Define combat types, unit state, map cells, and a seeded random interface.
2. Implement grid distance, movement, blocking terrain, and line of sight as pure functions.
3. Implement turn order, action points, and the unified action resolver.
4. Add the d20 check and one weapon attack.
5. Add damage, statuses, defense, and one skill with a target restriction.
6. Add basic enemy decision rules.
7. Build the battle UI around domain queries and commands.
8. Add Action Free and Free Target using structured/contextual inputs first.
9. Add an optional LLM intent adapter only after the deterministic pipeline is working.
10. Connect encounter results to rewards, repair, and run progression.

## Testing Priorities

- Movement cannot enter blocked or occupied cells.
- Range and line-of-sight checks agree with the map.
- An invalid action does not spend resources.
- The same seed and state produce the same checks and outcomes.
- Free targets cannot exceed a skill's declared target rules.
- Free-form requests cannot bypass the unified resolver.
- Enemy AI only selects legal actions.
- Combat completion returns a stable result to the run layer.

## Guiding Rule

**The player may describe what they want to try; the game engine decides what is possible and rolls for what happens.** This preserves player creativity while keeping combat fair, testable, and consistent.
