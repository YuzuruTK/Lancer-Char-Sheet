import React, { useState } from 'react';
import { useCharacterStore } from '../store/character-store';
import { BACKGROUNDS, TRIGGER_NAMES, Trigger, MANUFACTURERS } from '../models/types';
import talents from '../data/talents.json';
import licenses from '../data/licenses.json';

const GRIT_MAX = 6;

export function PilotTab() {
  const { sheet, updatePilot, updateMechSkills, addTrigger, removeTrigger, updateTrigger,
    addTalent, removeTalent, updateTalentRank, addLicense, removeLicense, updateLicense } = useCharacterStore();
  const { pilot } = sheet;

  const [newTriggerName, setNewTriggerName] = useState('');
  const [newTriggerVal, setNewTriggerVal] = useState<2 | 4 | 6>(2);
  const [newTalentId, setNewTalentId] = useState('');
  const [newLicenseMfr, setNewLicenseMfr] = useState('IPS-N');
  const [newLicenseName, setNewLicenseName] = useState('');

  const filteredLicenses = licenses.filter(l => l.manufacturer === newLicenseMfr);

  const addNewTrigger = () => {
    if (!newTriggerName) return;
    addTrigger({ name: newTriggerName, value: newTriggerVal });
    setNewTriggerName('');
    setNewTriggerVal(2);
  };

  const addNewTalent = () => {
    if (!newTalentId || pilot.talents.find(t => t.talentId === newTalentId)) return;
    addTalent({ talentId: newTalentId, rank: 1 });
    setNewTalentId('');
  };

  const addNewLicense = () => {
    if (!newLicenseName) return;
    addLicense({ manufacturer: newLicenseMfr, license: newLicenseName, rank: 1 });
    setNewLicenseName('');
  };

  const mechSkillKeys = ['hull', 'agility', 'systems', 'engineering'] as const;

  return (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="card">
        <div className="section-header">Pilot Identity</div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="field-label">Name</div>
            <input className="field-input" value={pilot.name} placeholder="Pilot name"
              onChange={e => updatePilot({ name: e.target.value })} />
          </div>
          <div>
            <div className="field-label">Callsign</div>
            <input className="field-input" value={pilot.callsign} placeholder="Callsign"
              onChange={e => updatePilot({ callsign: e.target.value })} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="field-label">Background</div>
            <select className="field-select" value={pilot.background}
              onChange={e => updatePilot({ background: e.target.value })}>
              {BACKGROUNDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <div className="field-label">License Level</div>
            <input type="number" className="field-input" min={0} max={12}
              value={pilot.licenseLevel}
              onChange={e => updatePilot({ licenseLevel: Math.min(12, Math.max(0, Number(e.target.value))) })} />
          </div>
        </div>
      </div>

      {/* GRIT */}
      <div className="card">
        <div className="section-header">Grit</div>
        <div className="flex items-center gap-3">
          {Array.from({ length: GRIT_MAX }).map((_, i) => (
            <button key={i}
              onClick={() => updatePilot({ grit: pilot.grit === i + 1 ? i : i + 1 })}
              className={`w-9 h-9 rounded font-mono font-bold text-sm border transition-all duration-150
                ${i < pilot.grit
                  ? 'bg-[#c1440e] border-[#c1440e] text-white'
                  : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280] hover:border-[#c1440e]/50'}`}>
              {i + 1}
            </button>
          ))}
          <span className="font-mono text-[#6b7280] text-sm ml-2">+{pilot.grit} GRIT</span>
        </div>
      </div>

      {/* Mech Skills */}
      <div className="card">
        <div className="section-header">Mech Skills</div>
        <div className="grid grid-cols-2 gap-4">
          {mechSkillKeys.map(skill => (
            <div key={skill}>
              <div className="field-label">{skill}</div>
              <div className="flex items-center gap-2">
                <button className="btn btn-ghost text-lg px-3 py-1"
                  onClick={() => updateMechSkills({ [skill]: Math.max(0, pilot.mechSkills[skill] - 1) })}>−</button>
                <div className="flex gap-1">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} onClick={() => updateMechSkills({ [skill]: i + 1 === pilot.mechSkills[skill] ? i : i + 1 })}
                      className={`w-5 h-5 rounded-sm cursor-pointer border transition-colors
                        ${i < pilot.mechSkills[skill]
                          ? 'bg-[#4fc3f7] border-[#4fc3f7]'
                          : 'bg-[#0a0c0f] border-[#1e2530] hover:border-[#4fc3f7]/50'}`} />
                  ))}
                </div>
                <button className="btn btn-ghost text-lg px-3 py-1"
                  onClick={() => updateMechSkills({ [skill]: Math.min(6, pilot.mechSkills[skill] + 1) })}>+</button>
                <span className="font-mono text-[#4fc3f7] w-6 text-center">{pilot.mechSkills[skill]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Triggers */}
      <div className="card">
        <div className="section-header">Triggers</div>
        <div className="space-y-2 mb-4">
          {pilot.triggers.map((t, i) => (
            <div key={i} className="flex items-center gap-2 bg-[#0a0c0f] border border-[#1e2530] rounded px-3 py-2">
              <select className="flex-1 bg-transparent text-[#e8eaed] font-mono text-sm focus:outline-none"
                value={t.name} onChange={e => updateTrigger(i, { ...t, name: e.target.value })}>
                {TRIGGER_NAMES.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <select className="bg-transparent text-[#c1440e] font-mono text-sm font-bold focus:outline-none w-12"
                value={t.value} onChange={e => updateTrigger(i, { ...t, value: Number(e.target.value) as 2 | 4 | 6 })}>
                <option value={2}>+2</option>
                <option value={4}>+4</option>
                <option value={6}>+6</option>
              </select>
              <button onClick={() => removeTrigger(i)} className="text-red-700 hover:text-red-400 font-mono text-xs ml-1">✕</button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <select className="field-select flex-1" value={newTriggerName}
            onChange={e => setNewTriggerName(e.target.value)}>
            <option value="">— Select trigger —</option>
            {TRIGGER_NAMES.filter(n => !pilot.triggers.find(t => t.name === n) || n === 'Custom Trigger').map(n =>
              <option key={n} value={n}>{n}</option>
            )}
          </select>
          <select className="field-select w-20" value={newTriggerVal}
            onChange={e => setNewTriggerVal(Number(e.target.value) as 2 | 4 | 6)}>
            <option value={2}>+2</option>
            <option value={4}>+4</option>
            <option value={6}>+6</option>
          </select>
          <button className="btn btn-primary" onClick={addNewTrigger} disabled={!newTriggerName}>Add</button>
        </div>
      </div>

      {/* Talents */}
      <div className="card">
        <div className="section-header">Talents</div>
        <div className="space-y-2 mb-4">
          {pilot.talents.map(t => {
            const talentData = talents.find(td => td.id === t.talentId);
            return (
              <div key={t.talentId} className="bg-[#0a0c0f] border border-[#1e2530] rounded p-3">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="font-mono text-sm text-[#e8eaed]">{talentData?.name || t.talentId}</span>
                    <div className="font-mono text-xs text-[#6b7280] mt-1">
                      {t.rank >= 1 && <div className="mt-1"><span className="text-[#c1440e]">I</span> {talentData?.rank1}</div>}
                      {t.rank >= 2 && <div className="mt-1"><span className="text-[#c1440e]">II</span> {talentData?.rank2}</div>}
                      {t.rank >= 3 && <div className="mt-1"><span className="text-[#c1440e]">III</span> {talentData?.rank3}</div>}
                    </div>
                  </div>
                  <button onClick={() => removeTalent(t.talentId)} className="text-red-700 hover:text-red-400 font-mono text-xs shrink-0">✕</button>
                </div>
                <div className="flex items-center gap-1">
                  {([1, 2, 3] as const).map(r => (
                    <button key={r} onClick={() => updateTalentRank(t.talentId, r)}
                      className={`flex-1 py-1 rounded text-xs font-mono font-bold border transition-colors
                        ${t.rank >= r ? 'bg-[#c1440e] border-[#c1440e] text-white' : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280] hover:border-[#c1440e]/50'}`}>
                      {'I'.repeat(r)}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-2">
          <select className="field-select flex-1" value={newTalentId} onChange={e => setNewTalentId(e.target.value)}>
            <option value="">— Select talent —</option>
            {talents.filter(t => !pilot.talents.find(pt => pt.talentId === t.id)).map(t =>
              <option key={t.id} value={t.id}>{t.name}</option>
            )}
          </select>
          <button className="btn btn-primary" onClick={addNewTalent} disabled={!newTalentId}>Add</button>
        </div>
      </div>

      {/* Licenses */}
      <div className="card">
        <div className="section-header">Licenses</div>
        <div className="space-y-2 mb-4">
          {pilot.licenses.map((l, i) => (
            <div key={i} className="flex items-center gap-2 bg-[#0a0c0f] border border-[#1e2530] rounded px-3 py-2">
              <span className="font-mono text-xs text-[#6b7280] w-24 shrink-0">{l.manufacturer}</span>
              <span className="font-mono text-sm text-[#e8eaed] flex-1">{l.license}</span>
              <div className="flex gap-1">
                {([0, 1, 2, 3] as const).map(r => (
                  <button key={r} onClick={() => updateLicense(i, { ...l, rank: r })}
                    className={`w-7 h-7 rounded text-xs font-mono font-bold border transition-colors
                      ${l.rank >= r && r > 0 ? 'bg-[#4fc3f7] border-[#4fc3f7] text-[#0a0c0f]' : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280]'}`}>
                    {r}
                  </button>
                ))}
              </div>
              <button onClick={() => removeLicense(i)} className="text-red-700 hover:text-red-400 font-mono text-xs">✕</button>
            </div>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <select className="field-select w-36" value={newLicenseMfr} onChange={e => { setNewLicenseMfr(e.target.value); setNewLicenseName(''); }}>
            {MANUFACTURERS.filter(m => m !== 'GMS').map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <select className="field-select flex-1 min-w-0" value={newLicenseName} onChange={e => setNewLicenseName(e.target.value)}>
            <option value="">— Select license —</option>
            {filteredLicenses.filter(l => !pilot.licenses.find(pl => pl.license === l.name)).map(l =>
              <option key={l.name} value={l.name}>{l.name}</option>
            )}
          </select>
          <button className="btn btn-primary" onClick={addNewLicense} disabled={!newLicenseName}>Add</button>
        </div>
      </div>
    </div>
  );
}
