
import React from 'react';
import { Team } from '../types';

interface ScoreboardProps {
  teams: Team[];
  currentTeamId: number | undefined;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ teams, currentTeamId }) => {
  return (
    <div className="w-full sticky bottom-0 left-0 bg-gray-900/80 backdrop-blur-sm p-2 md:p-4 border-t border-gray-700">
      <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 max-w-7xl mx-auto`}>
        {teams.map((team) => (
          <div
            key={team.id}
            className={`
              p-3 rounded-lg text-center transition-all duration-300
              ${team.id === currentTeamId ? 'bg-fuchsia-600 shadow-lg shadow-fuchsia-500/50 scale-105' : 'bg-gray-800 border border-gray-700'}
            `}
          >
            <p className="font-bold text-sm md:text-lg truncate">{team.name}</p>
            <p className="font-black text-2xl md:text-4xl text-cyan-400">{team.score}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Scoreboard;
