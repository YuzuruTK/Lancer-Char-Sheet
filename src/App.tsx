import React from 'react';
import { useCharacterStore } from './store/character-store';
import { Header } from './components/Header';
import { PilotTab } from './components/PilotTab';
import { MechTab } from './components/MechTab';

export function App() {
  const { activeTab, setActiveTab } = useCharacterStore();

  return (
    <div className="min-h-screen bg-[#0a0c0f]">
      <Header />

      {/* Tab nav */}
      <div className="sticky top-[89px] z-40 bg-[#0a0c0f] border-b border-[#1e2530]">
        <div className="max-w-4xl mx-auto px-4 flex gap-0">
          {(['pilot', 'mech'] as const).map(tab => (
            <button key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-mono text-xs uppercase tracking-[0.2em] px-6 py-3 border-b-2 transition-all duration-150
                ${activeTab === tab
                  ? 'border-[#c1440e] text-[#c1440e]'
                  : 'border-transparent text-[#6b7280] hover:text-[#e8eaed]'}`}>
              {tab === 'pilot' ? '▸ Pilot' : '▸ Mech'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'pilot' ? <PilotTab /> : <MechTab />}
      </main>
    </div>
  );
}
