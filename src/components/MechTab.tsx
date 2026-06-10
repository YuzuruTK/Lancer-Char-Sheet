import React, { useState } from 'react';
import { useCharacterStore } from '../store/character-store';
import frames from '../data/frames.json';
import weapons from '../data/weapons.json';
import systems from '../data/systems.json';
import { calcMechStats } from '../utils/stats';
import { Frame } from '../models/types';

const MANUFACTURERS = ['GMS', 'IPS-N', 'Harrison Armory', 'SSC', 'HORUS'];

export function MechTab() {
  const { sheet, updateMech, addWeapon, removeWeapon, addSystem, removeSystem } = useCharacterStore();
  const { mech } = sheet;

  const [weaponFilter, setWeaponFilter] = useState('');
  const [systemFilter, setSystemFilter] = useState('');
  const [newWeaponId, setNewWeaponId] = useState('');
  const [newSystemId, setNewSystemId] = useState('');
  const [frameFilter, setFrameFilter] = useState('');

  const currentFrame = frames.find(f => f.id === mech.frame) as Frame | undefined;
  const mechStats = calcMechStats(sheet, currentFrame);

  const filteredFrames = frameFilter
    ? frames.filter(f => f.manufacturer === frameFilter)
    : frames;

  const filteredWeapons = weaponFilter
    ? weapons.filter(w => w.manufacturer === weaponFilter)
    : weapons;

  const filteredSystems = systemFilter
    ? systems.filter(s => s.manufacturer === systemFilter)
    : systems;

  const equippedWeaponObjs = mech.weapons.map(w => weapons.find(wd => wd.id === w.weaponId));
  const equippedSystemObjs = mech.systems.map(s => systems.find(sd => sd.id === s.systemId));

  const usedSP = mech.systems.reduce((acc, s) => {
    const sys = systems.find(sd => sd.id === s.systemId);
    return acc + (sys?.spCost || 0);
  }, 0);

  const statItems = [
    { label: 'HP', value: mechStats.hp },
    { label: 'Armor', value: mechStats.armor },
    { label: 'Speed', value: mechStats.speed },
    { label: 'Evasion', value: mechStats.evasion },
    { label: 'E-Defense', value: mechStats.eDefense },
    { label: 'Heat Cap', value: mechStats.heatCap },
    { label: 'Repair Cap', value: mechStats.repairCap },
    { label: 'Save Target', value: mechStats.saveTarget },
    { label: 'Tech Atk', value: (mechStats.techAttack >= 0 ? '+' : '') + mechStats.techAttack },
    { label: 'Sensors', value: mechStats.sensorRange },
  ];

  return (
    <div className="space-y-6">
      {/* Mech Name & Frame */}
      <div className="card">
        <div className="section-header">Frame Configuration</div>
        <div className="mb-4">
          <div className="field-label">Mech Name</div>
          <input className="field-input" value={mech.name} placeholder="e.g. Blackbird"
            onChange={e => updateMech({ name: e.target.value })} />
        </div>
        <div className="field-label">Manufacturer Filter</div>
        <div className="flex gap-2 flex-wrap mb-3">
          <button onClick={() => setFrameFilter('')}
            className={`tag border cursor-pointer transition-colors ${!frameFilter ? 'bg-[#c1440e]/20 border-[#c1440e] text-[#c1440e]' : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280] hover:border-[#c1440e]/50'}`}>
            ALL
          </button>
          {MANUFACTURERS.map(m => (
            <button key={m} onClick={() => setFrameFilter(m === frameFilter ? '' : m)}
              className={`tag border cursor-pointer transition-colors ${frameFilter === m ? 'bg-[#c1440e]/20 border-[#c1440e] text-[#c1440e]' : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280] hover:border-[#c1440e]/50'}`}>
              {m}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {filteredFrames.map(f => (
            <button key={f.id} onClick={() => updateMech({ frame: f.id })}
              className={`text-left p-3 rounded border transition-all duration-150
                ${mech.frame === f.id
                  ? 'bg-[#c1440e]/10 border-[#c1440e]'
                  : 'bg-[#0a0c0f] border-[#1e2530] hover:border-[#c1440e]/40'}`}>
              <div className="font-mono text-sm font-bold text-[#e8eaed]">{f.name}</div>
              <div className="font-mono text-xs text-[#6b7280]">{f.manufacturer} · Size {f.size}</div>
              <div className="font-mono text-xs text-[#4fc3f7] mt-1">
                HP {f.hp} · Armor {f.armor} · Spd {f.speed}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Derived Stats */}
      {currentFrame && (
        <div className="card">
          <div className="section-header">Combat Statistics</div>
          <div className="grid grid-cols-5 gap-2">
            {statItems.map(s => (
              <div key={s.label} className="stat-box">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className={`font-mono text-xs ${usedSP > (currentFrame?.systemPoints || 0) ? 'text-red-500' : 'text-[#4fc3f7]'}`}>
              SP: {usedSP} / {currentFrame?.systemPoints || 0}
            </div>
            <div className="flex-1 h-1.5 bg-[#0a0c0f] rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-300 ${usedSP > (currentFrame?.systemPoints || 0) ? 'bg-red-500' : 'bg-[#4fc3f7]'}`}
                style={{ width: `${Math.min(100, (usedSP / (currentFrame?.systemPoints || 1)) * 100)}%` }} />
            </div>
            <div className="font-mono text-xs text-[#6b7280]">Mounts: {currentFrame?.mounts?.join(', ')}</div>
          </div>
        </div>
      )}

      {/* Weapons */}
      <div className="card">
        <div className="section-header">Weapons</div>
        {equippedWeaponObjs.length > 0 && (
          <div className="space-y-2 mb-4">
            {equippedWeaponObjs.map((w, i) => w && (
              <div key={i} className="bg-[#0a0c0f] border border-[#1e2530] rounded p-3 flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-sm text-[#e8eaed] font-bold">{w.name}</div>
                  <div className="font-mono text-xs text-[#6b7280] mt-0.5">{w.manufacturer} · {w.type} · {w.mountType}</div>
                  <div className="font-mono text-xs text-[#4fc3f7] mt-1">{w.damage} · {w.range}</div>
                  {w.tags.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {w.tags.map(tag => <span key={tag} className="tag bg-[#1e2530] text-[#6b7280]">{tag}</span>)}
                    </div>
                  )}
                </div>
                <button onClick={() => removeWeapon(i)} className="text-red-700 hover:text-red-400 font-mono text-xs shrink-0">✕</button>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2 flex-wrap mb-2">
          {MANUFACTURERS.map(m => (
            <button key={m} onClick={() => setWeaponFilter(m === weaponFilter ? '' : m)}
              className={`tag border cursor-pointer transition-colors ${weaponFilter === m ? 'bg-[#c1440e]/20 border-[#c1440e] text-[#c1440e]' : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280] hover:border-[#c1440e]/50'}`}>
              {m}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <select className="field-select flex-1" value={newWeaponId} onChange={e => setNewWeaponId(e.target.value)}>
            <option value="">— Select weapon —</option>
            {filteredWeapons.map(w => <option key={w.id} value={w.id}>{w.name} ({w.mountType})</option>)}
          </select>
          <button className="btn btn-primary" onClick={() => { if (newWeaponId) { addWeapon({ weaponId: newWeaponId }); setNewWeaponId(''); } }} disabled={!newWeaponId}>
            Equip
          </button>
        </div>
      </div>

      {/* Systems */}
      <div className="card">
        <div className="section-header">Systems</div>
        {equippedSystemObjs.length > 0 && (
          <div className="space-y-2 mb-4">
            {equippedSystemObjs.map((s, i) => s && (
              <div key={i} className="bg-[#0a0c0f] border border-[#1e2530] rounded p-3 flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-[#e8eaed] font-bold">{s.name}</span>
                    <span className="tag bg-[#4fc3f7]/10 border border-[#4fc3f7]/30 text-[#4fc3f7]">{s.spCost} SP</span>
                  </div>
                  <div className="font-mono text-xs text-[#6b7280] mt-0.5">{s.manufacturer}</div>
                  <div className="font-mono text-xs text-[#6b7280] mt-1">{s.description}</div>
                  {s.tags.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {s.tags.map(tag => <span key={tag} className="tag bg-[#1e2530] text-[#6b7280]">{tag}</span>)}
                    </div>
                  )}
                </div>
                <button onClick={() => removeSystem(i)} className="text-red-700 hover:text-red-400 font-mono text-xs shrink-0">✕</button>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2 flex-wrap mb-2">
          {MANUFACTURERS.map(m => (
            <button key={m} onClick={() => setSystemFilter(m === systemFilter ? '' : m)}
              className={`tag border cursor-pointer transition-colors ${systemFilter === m ? 'bg-[#c1440e]/20 border-[#c1440e] text-[#c1440e]' : 'bg-[#0a0c0f] border-[#1e2530] text-[#6b7280] hover:border-[#c1440e]/50'}`}>
              {m}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <select className="field-select flex-1" value={newSystemId} onChange={e => setNewSystemId(e.target.value)}>
            <option value="">— Select system —</option>
            {filteredSystems.map(s => <option key={s.id} value={s.id}>{s.name} ({s.spCost} SP)</option>)}
          </select>
          <button className="btn btn-primary" onClick={() => { if (newSystemId) { addSystem({ systemId: newSystemId }); setNewSystemId(''); } }} disabled={!newSystemId}>
            Install
          </button>
        </div>
      </div>
    </div>
  );
}
