// Core models matching the specification

export interface Trigger {
  name: string;
  value: 2 | 4 | 6;
}

export interface TalentRank {
  talentId: string;
  rank: 1 | 2 | 3;
}

export interface LicenseRank {
  manufacturer: string;
  license: string;
  rank: 0 | 1 | 2 | 3;
}

export interface MechSkills {
  hull: number;
  agility: number;
  systems: number;
  engineering: number;
}

export interface Pilot {
  name: string;
  callsign: string;
  background: string;
  licenseLevel: number;
  grit: number;
  triggers: Trigger[];
  talents: TalentRank[];
  licenses: LicenseRank[];
  mechSkills: MechSkills;
}

export interface EquippedWeapon {
  weaponId: string;
}

export interface EquippedSystem {
  systemId: string;
}

export interface Mech {
  name: string;
  frame: string;
  weapons: EquippedWeapon[];
  systems: EquippedSystem[];
}

export interface CharacterSheet {
  version: string;
  pilot: Pilot;
  mech: Mech;
}

// Static data models
export interface Talent {
  id: string;
  name: string;
  rank1: string;
  rank2: string;
  rank3: string;
}

export interface Frame {
  id: string;
  manufacturer: string;
  name: string;
  size: string;
  hp: number;
  armor: number;
  speed: number;
  evasion: number;
  eDefense: number;
  heatCap: number;
  repairCap: number;
  sensorRange: number;
  systemPoints: number;
  mounts: string[];
}

export interface Weapon {
  id: string;
  name: string;
  manufacturer: string;
  type: string;
  mountType: string;
  damage: string;
  range: string;
  tags: string[];
}

export interface System {
  id: string;
  name: string;
  manufacturer: string;
  spCost: number;
  tags: string[];
  description: string;
}

export interface License {
  manufacturer: string;
  name: string;
  rank1Unlocks: string[];
  rank2Unlocks: string[];
  rank3Unlocks: string[];
}

// Derived stats (calculated at runtime)
export interface PilotStats {
  hp: number;
  evasion: number;
  eDefense: number;
  speed: number;
}

export interface MechStats {
  hp: number;
  armor: number;
  speed: number;
  evasion: number;
  eDefense: number;
  heatCap: number;
  repairCap: number;
  saveTarget: number;
  techAttack: number;
  sensorRange: number;
}

export const BACKGROUNDS = [
  "Celebrity", "Colonist", "Criminal", "Far-Field Team", "Hacker", "Mechanic",
  "Medic", "Mercenary", "NHP Specialist", "Noble", "Outlaw", "Penal Colonist",
  "Priest", "Scientist", "Soldier", "Spaceborn", "Spec Ops", "Super Soldier",
  "Starship Pilot", "Worker", "Custom"
] as const;

export const TRIGGER_NAMES = [
  "Act Unseen or Unheard", "Apply Fists to Faces", "Assault", "Blow Something Up",
  "Charm", "Get a Hold of Something", "Get Somewhere Quickly", "Hack or Fix",
  "Invent or Create", "Investigate", "Lead or Inspire", "Patch", "Pull Rank",
  "Read a Situation", "Show Off", "Spot", "Stay Cool", "Survive",
  "Take Control", "Take Someone Out", "Threaten", "Word on the Street",
  "Custom Trigger"
] as const;

export const MANUFACTURERS = ["GMS", "IPS-N", "Harrison Armory", "SSC", "HORUS"] as const;

export const defaultSheet = (): CharacterSheet => ({
  version: "1.0",
  pilot: {
    name: "",
    callsign: "",
    background: "Soldier",
    licenseLevel: 0,
    grit: 0,
    triggers: [],
    talents: [],
    licenses: [],
    mechSkills: { hull: 0, agility: 0, systems: 0, engineering: 0 }
  },
  mech: {
    name: "",
    frame: "everest",
    weapons: [],
    systems: []
  }
});
