import React, { useRef } from 'react';
import { useCharacterStore } from '../store/character-store';
import { calcPilotStats } from '../utils/stats';
import frames from '../data/frames.json';
import { Frame } from '../models/types';

export function Header() {
  const { sheet, exportSheet, importSheet, resetSheet } = useCharacterStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const pilotStats = calcPilotStats(sheet);
  const frame = frames.find(f => f.id === sheet.mech.frame) as Frame | undefined;

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const ok = importSheet(text);
      if (!ok) alert('Invalid character sheet file.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const pilotName = sheet.pilot.callsign
    ? `${sheet.pilot.callsign}${sheet.pilot.name ? ` // ${sheet.pilot.name}` : ''}`
    : sheet.pilot.name || 'UNNAMED PILOT';

  return (
    <header className="bg-[#0a0c0f] border-b border-[#1e2530] sticky top-0 z-50">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#1e2530]/50">
        <div className="flex items-center gap-3">
          <div className="font-mono text-[#c1440e] font-bold text-sm tracking-widest">LANCER</div>
          <div className="w-px h-4 bg-[#1e2530]" />
          <div className="font-mono text-xs text-[#6b7280] tracking-wider">PILOT MANAGEMENT SYSTEM</div>
        </div>
        <div className="flex items-center gap-2">
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
          <button className="btn btn-ghost text-[10px]" onClick={() => fileRef.current?.click()}>Import</button>
          <button className="btn btn-ghost text-[10px]" onClick={exportSheet}>Export</button>
          <button className="btn btn-danger text-[10px]" onClick={() => {
            if (confirm('Reset sheet? This cannot be undone.')) resetSheet();
          }}>Reset</button>
        </div>
      </div>

      {/* Pilot HUD */}
      <div className="px-4 py-3 flex items-center gap-6 flex-wrap">
        <div>
          <div className="font-mono text-xs text-[#6b7280] uppercase tracking-widest">Pilot</div>
          <div className="font-mono text-lg font-bold text-[#e8eaed] leading-tight">{pilotName}</div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="font-mono text-xs text-[#6b7280]">LL{sheet.pilot.licenseLevel}</span>
            {sheet.pilot.background && (
              <>
                <span className="text-[#1e2530]">·</span>
                <span className="font-mono text-xs text-[#6b7280]">{sheet.pilot.background}</span>
              </>
            )}
            <span className="text-[#1e2530]">·</span>
            <span className="font-mono text-xs text-[#c1440e]">GRIT +{sheet.pilot.grit}</span>
          </div>
        </div>

        <div className="w-px h-10 bg-[#1e2530]" />

        <div className="flex items-center gap-4">
          {[
            { label: 'HP', value: pilotStats.hp },
            { label: 'EVA', value: pilotStats.evasion },
            { label: 'E-DEF', value: pilotStats.eDefense },
            { label: 'SPD', value: pilotStats.speed },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="font-mono text-base font-bold text-[#e8eaed]">{s.value}</div>
              <div className="font-mono text-[9px] text-[#6b7280] uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>

        {frame && (
          <>
            <div className="w-px h-10 bg-[#1e2530]" />
            <div>
              <div className="font-mono text-xs text-[#6b7280] uppercase tracking-widest">Frame</div>
              <div className="font-mono text-base font-bold text-[#4fc3f7] leading-tight frame-online">
                {sheet.mech.name || frame.name} <span className="text-[#6b7280] font-normal text-sm">({frame.manufacturer})</span>
              </div>
              <div className="font-mono text-xs text-[#6b7280] mt-0.5">
                {frame.mounts.join(' · ')}
              </div>
            </div>
          </>
        )}

        <div className="ml-auto">
          <div className="font-mono text-[10px] text-[#1e2530] uppercase tracking-widest">AUTOSAVE ACTIVE</div>
        </div>
      </div>
    </header>
  );
}
