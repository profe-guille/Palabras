
import React, { useState, useMemo } from 'react';
import { Team } from '../types';

interface TeamSetupScreenProps {
  onGameStart: (teams: Team[]) => void;
}

const TeamSetupScreen: React.FC<TeamSetupScreenProps> = ({ onGameStart }) => {
  const [numTeams, setNumTeams] = useState(2);
  const [teamNames, setTeamNames] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState<string | null>(null);

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...teamNames];
    newNames[index] = name;
    setTeamNames(newNames);
  };

  const handleStart = () => {
    const activeTeams = teamNames.slice(0, numTeams).map((name, index) => ({
      id: index,
      name: name.trim() || `Equipo ${index + 1}`,
      score: 0,
    }));

    if (activeTeams.some(team => !team.name)) {
        setError('Todos los equipos deben tener un nombre.');
        return;
    }
    
    setError(null);
    onGameStart(activeTeams);
  };

  const teamInputs = useMemo(() => {
    return Array.from({ length: numTeams }, (_, i) => (
      <div key={i} className="relative">
        <input
          type="text"
          placeholder={`Nombre del Equipo ${i + 1}`}
          value={teamNames[i]}
          onChange={(e) => handleNameChange(i, e.target.value)}
          className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500 transition-colors"
        />
      </div>
    ));
  }, [numTeams, teamNames]);

  return (
    <div className="h-full flex items-center justify-center">
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 shadow-2xl max-w-lg w-full animate-slideUp">
        <h2 className="text-4xl font-bold text-center mb-6 text-cyan-400">Configuración de Equipos</h2>
        
        <div className="mb-6">
          <label className="block text-lg font-semibold mb-2 text-gray-300">Número de Equipos: {numTeams}</label>
          <input
            type="range"
            min="2"
            max="6"
            value={numTeams}
            onChange={(e) => setNumTeams(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
          />
          <div className="flex justify-between text-sm text-gray-400 px-1">
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          {teamInputs}
        </div>
        
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <button
          onClick={handleStart}
          className="w-full text-xl font-bold bg-fuchsia-600 text-white py-3 px-8 rounded-lg shadow-lg shadow-fuchsia-500/30 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-fuchsia-500/50"
        >
          ¡Empezar a Jugar!
        </button>
      </div>
    </div>
  );
};

export default TeamSetupScreen;
