
import React, { useState } from 'react';
import { Search, Filter, Shield, Award } from 'lucide-react';
import { ROSTER_DATA } from '../constants';
import { Player } from '../types';

// Fixed: Moved PlayerCard outside and typed with React.FC to handle key prop correctly in list rendering
const PlayerCard: React.FC<{ player: Player }> = ({ player }) => (
  <div className="bg-white border border-gray-200 group hover:border-shrine-blue transition-all overflow-hidden">
    <div className="flex items-center">
      <div className={`w-2 ${player.team === 'East' ? 'bg-shrine-red' : 'bg-shrine-blue'} self-stretch`}></div>
      <div className="flex-1 p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">
              {player.position} {player.jersey ? `• #${player.jersey}` : ''}
            </span>
            <h3 className="text-shrine-dark font-heading font-bold text-2xl uppercase italic group-hover:text-shrine-blue transition-colors">
              {player.name}
            </h3>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-white text-xs ${player.team === 'East' ? 'bg-shrine-red' : 'bg-shrine-blue'}`}>
            {player.team[0]}
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">College</span>
            <span className="text-shrine-dark font-bold">{player.college}</span>
          </div>
          {(player.height || player.weight) && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">HT/WT</span>
              <span className="text-shrine-dark font-bold">
                {player.height || '-'} / {player.weight ? `${player.weight} lbs` : '-'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

const Roster: React.FC = () => {
  const [view, setView] = useState<'East' | 'West' | 'Coaches' | 'Full'>('Full');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlayers = ROSTER_DATA.filter(player => {
    const matchesSearch = 
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.position.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (view === 'Full') return matchesSearch;
    if (view === 'Coaches') return matchesSearch && player.isCoach;
    return matchesSearch && player.team === view && !player.isCoach;
  });

  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <header className="bg-shrine-dark pt-24 pb-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-white font-heading font-bold text-6xl uppercase italic tracking-tighter mb-8">
            The 2025 <span className="text-shrine-blue">Roster</span>
          </h1>
          
          {/* Controls */}
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md p-2 flex flex-col md:flex-row gap-2 border border-white/10">
            {(['Full', 'East', 'West', 'Coaches'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex-1 py-4 font-heading font-bold uppercase tracking-widest transition-all ${
                  view === v 
                    ? 'bg-shrine-red text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {v} Roster
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Roster Listing */}
      <section className="py-16 bg-shrine-gray min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search by name, college, or position..." 
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 focus:outline-none focus:ring-1 focus:ring-shrine-blue text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 text-gray-400 font-bold uppercase text-xs tracking-widest">
              <Filter className="w-4 h-4" />
              Showing {filteredPlayers.length} Participants
            </div>
          </div>

          {filteredPlayers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlayers.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-dashed border-gray-300">
              <p className="text-gray-500 font-medium">No players found matching your search.</p>
              <button 
                onClick={() => {setView('Full'); setSearchQuery('');}}
                className="mt-4 text-shrine-blue font-bold underline uppercase text-sm"
              >
                Reset Filters
              </button>
            </div>
          )}
          
          <div className="mt-20 p-12 bg-shrine-dark text-white text-center relative overflow-hidden skew-element">
             <div className="unskew-element relative z-10">
               <Award className="w-12 h-12 text-shrine-red mx-auto mb-6" />
               <h2 className="font-heading font-bold text-4xl uppercase italic mb-4">Draft Board Potential</h2>
               <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                 Historically, over 70% of Shrine Bowl participants go on to play in the NFL. These are the stars of tomorrow.
               </p>
               <button className="bg-shrine-blue px-10 py-4 font-heading font-bold uppercase tracking-widest hover:bg-shrine-red transition-colors">
                 View Historical Draft Picks
               </button>
             </div>
             <div className="absolute inset-0 halftone-pattern opacity-10"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Roster;
