import { CharacterSheet, PilotStats, MechStats, Frame } from '../models/types';

export function calcPilotStats(sheet: CharacterSheet): PilotStats {
  const { mechSkills } = sheet.pilot;
  const grit = sheet.pilot.grit || 0;
  return {
    hp: 10 + grit * 2,
    evasion: 10 + mechSkills.agility,
    eDefense: 10 + mechSkills.systems,
    speed: 4 + Math.floor(mechSkills.agility / 2)
  };
}

export function calcMechStats(sheet: CharacterSheet, frame: Frame | undefined): MechStats {
  if (!frame) {
    return { hp: 0, armor: 0, speed: 0, evasion: 0, eDefense: 0, heatCap: 0, repairCap: 0, saveTarget: 10, techAttack: 0, sensorRange: 0 };
  }
  const { hull, agility, systems, engineering } = sheet.pilot.mechSkills;
  const grit = sheet.pilot.grit || 0;
  return {
    hp: frame.hp + hull * 2,
    armor: frame.armor,
    speed: frame.speed + agility,
    evasion: frame.evasion + agility,
    eDefense: frame.eDefense + systems,
    heatCap: frame.heatCap + engineering,
    repairCap: frame.repairCap + Math.floor(hull / 2),
    saveTarget: 10 + grit,
    techAttack: -2 + systems,
    sensorRange: frame.sensorRange
  };
}
