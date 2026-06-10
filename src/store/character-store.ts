import { create } from 'zustand';
import { CharacterSheet, defaultSheet, Trigger, TalentRank, LicenseRank, EquippedWeapon, EquippedSystem } from '../models/types';

const STORAGE_KEY = 'lancer-character-sheet';

function loadFromStorage(): CharacterSheet {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultSheet();
}

function saveToStorage(sheet: CharacterSheet) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sheet));
  } catch {}
}

interface CharacterStore {
  sheet: CharacterSheet;
  activeTab: 'pilot' | 'mech';
  setActiveTab: (tab: 'pilot' | 'mech') => void;
  updatePilot: (updates: Partial<CharacterSheet['pilot']>) => void;
  updateMech: (updates: Partial<CharacterSheet['mech']>) => void;
  updateMechSkills: (updates: Partial<CharacterSheet['pilot']['mechSkills']>) => void;
  addTrigger: (trigger: Trigger) => void;
  removeTrigger: (index: number) => void;
  updateTrigger: (index: number, trigger: Trigger) => void;
  addTalent: (talent: TalentRank) => void;
  removeTalent: (talentId: string) => void;
  updateTalentRank: (talentId: string, rank: 1 | 2 | 3) => void;
  addLicense: (license: LicenseRank) => void;
  removeLicense: (index: number) => void;
  updateLicense: (index: number, license: LicenseRank) => void;
  addWeapon: (weapon: EquippedWeapon) => void;
  removeWeapon: (index: number) => void;
  addSystem: (system: EquippedSystem) => void;
  removeSystem: (index: number) => void;
  exportSheet: () => void;
  importSheet: (data: string) => boolean;
  resetSheet: () => void;
}

export const useCharacterStore = create<CharacterStore>((set, get) => ({
  sheet: loadFromStorage(),
  activeTab: 'pilot',

  setActiveTab: (tab) => set({ activeTab: tab }),

  updatePilot: (updates) => {
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, ...updates } };
    saveToStorage(sheet);
    set({ sheet });
  },

  updateMech: (updates) => {
    const sheet = { ...get().sheet, mech: { ...get().sheet.mech, ...updates } };
    saveToStorage(sheet);
    set({ sheet });
  },

  updateMechSkills: (updates) => {
    const sheet = {
      ...get().sheet,
      pilot: {
        ...get().sheet.pilot,
        mechSkills: { ...get().sheet.pilot.mechSkills, ...updates }
      }
    };
    saveToStorage(sheet);
    set({ sheet });
  },

  addTrigger: (trigger) => {
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, triggers: [...get().sheet.pilot.triggers, trigger] } };
    saveToStorage(sheet);
    set({ sheet });
  },

  removeTrigger: (index) => {
    const triggers = get().sheet.pilot.triggers.filter((_, i) => i !== index);
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, triggers } };
    saveToStorage(sheet);
    set({ sheet });
  },

  updateTrigger: (index, trigger) => {
    const triggers = get().sheet.pilot.triggers.map((t, i) => i === index ? trigger : t);
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, triggers } };
    saveToStorage(sheet);
    set({ sheet });
  },

  addTalent: (talent) => {
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, talents: [...get().sheet.pilot.talents, talent] } };
    saveToStorage(sheet);
    set({ sheet });
  },

  removeTalent: (talentId) => {
    const talents = get().sheet.pilot.talents.filter(t => t.talentId !== talentId);
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, talents } };
    saveToStorage(sheet);
    set({ sheet });
  },

  updateTalentRank: (talentId, rank) => {
    const talents = get().sheet.pilot.talents.map(t => t.talentId === talentId ? { ...t, rank } : t);
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, talents } };
    saveToStorage(sheet);
    set({ sheet });
  },

  addLicense: (license) => {
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, licenses: [...get().sheet.pilot.licenses, license] } };
    saveToStorage(sheet);
    set({ sheet });
  },

  removeLicense: (index) => {
    const licenses = get().sheet.pilot.licenses.filter((_, i) => i !== index);
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, licenses } };
    saveToStorage(sheet);
    set({ sheet });
  },

  updateLicense: (index, license) => {
    const licenses = get().sheet.pilot.licenses.map((l, i) => i === index ? license : l);
    const sheet = { ...get().sheet, pilot: { ...get().sheet.pilot, licenses } };
    saveToStorage(sheet);
    set({ sheet });
  },

  addWeapon: (weapon) => {
    const sheet = { ...get().sheet, mech: { ...get().sheet.mech, weapons: [...get().sheet.mech.weapons, weapon] } };
    saveToStorage(sheet);
    set({ sheet });
  },

  removeWeapon: (index) => {
    const weapons = get().sheet.mech.weapons.filter((_, i) => i !== index);
    const sheet = { ...get().sheet, mech: { ...get().sheet.mech, weapons } };
    saveToStorage(sheet);
    set({ sheet });
  },

  addSystem: (system) => {
    const sheet = { ...get().sheet, mech: { ...get().sheet.mech, systems: [...get().sheet.mech.systems, system] } };
    saveToStorage(sheet);
    set({ sheet });
  },

  removeSystem: (index) => {
    const systems = get().sheet.mech.systems.filter((_, i) => i !== index);
    const sheet = { ...get().sheet, mech: { ...get().sheet.mech, systems } };
    saveToStorage(sheet);
    set({ sheet });
  },

  exportSheet: () => {
    const sheet = get().sheet;
    const blob = new Blob([JSON.stringify(sheet, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const name = sheet.pilot.callsign || sheet.pilot.name || 'pilot';
    a.href = url;
    a.download = `lancer-${name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importSheet: (data) => {
    try {
      const parsed = JSON.parse(data);
      if (!parsed.version || !parsed.pilot || !parsed.mech) return false;
      saveToStorage(parsed);
      set({ sheet: parsed });
      return true;
    } catch {
      return false;
    }
  },

  resetSheet: () => {
    const sheet = defaultSheet();
    saveToStorage(sheet);
    set({ sheet });
  }
}));
