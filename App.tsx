
import React, { useState, useCallback, useMemo } from 'react';
import { GameState, Team, Card } from './types';
import { CARDS_DATA } from './constants';
import StartScreen from './components/StartScreen';
import TeamSetupScreen from './components/TeamSetupScreen';
import GameBoard from './components/GameBoard';
import Scoreboard from './components/Scoreboard';
import Modal from './components/Modal';
import { BombIcon, TrophyIcon, ShuffleIcon } from './components/icons/Icons';

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [teams, setTeams] = useState<Team[]>([]);
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);

  const handleStartSetup = useCallback(() => {
    setGameState(GameState.TeamSetup);
  }, []);

  const handleGameStart = useCallback((newTeams: Team[]) => {
    setTeams(newTeams);
    setCards(shuffleArray(CARDS_DATA).map(cardData => ({ ...cardData, revealed: false })));
    setCurrentTeamIndex(0);
    setGameState(GameState.Playing);
  }, []);

  const handleSelectCard = useCallback((cardId: number) => {
    const card = cards.find(c => c.id === cardId);
    if (card && !card.revealed) {
      setSelectedCard(card);
      setIsAnswerVisible(false);
    }
  }, [cards]);

  const handleNextTurn = useCallback(() => {
    const revealedCardsCount = cards.filter(c => c.revealed).length;
    if (revealedCardsCount === cards.length) {
      setGameState(GameState.End);
    } else {
      setCurrentTeamIndex(prevIndex => (prevIndex + 1) % teams.length);
    }
    setSelectedCard(null);
    setIsAnswerVisible(false);
  }, [cards, teams.length]);

  const revealAndSetCard = useCallback((cardId: number) => {
    setCards(prevCards =>
      prevCards.map(c => c.id === cardId ? { ...c, revealed: true } : c)
    );
  }, []);

  const handleCorrectAnswer = useCallback(() => {
    if (!selectedCard) return;
    setTeams(prevTeams =>
      prevTeams.map((team, index) =>
        index === currentTeamIndex ? { ...team, score: team.score + selectedCard.points } : team
      )
    );
    revealAndSetCard(selectedCard.id);
    handleNextTurn();
  }, [selectedCard, currentTeamIndex, handleNextTurn, revealAndSetCard]);

  const handleIncorrectAnswer = useCallback(() => {
    if (!selectedCard) return;
    revealAndSetCard(selectedCard.id);
    handleNextTurn();
  }, [selectedCard, handleNextTurn, revealAndSetCard]);

  const handleKaboom = useCallback(() => {
    if (!selectedCard) return;
    setTeams(prevTeams =>
      prevTeams.map((team, index) =>
        index === currentTeamIndex ? { ...team, score: 0 } : team
      )
    );
    revealAndSetCard(selectedCard.id);
    handleNextTurn();
  }, [selectedCard, currentTeamIndex, handleNextTurn, revealAndSetCard]);
  
  const handleResetGame = useCallback(() => {
      setTeams([]);
      setCards([]);
      setCurrentTeamIndex(0);
      setSelectedCard(null);
      setGameState(GameState.Start);
  }, []);

  const handleShuffleBoard = useCallback(() => {
    if (window.confirm('¿Estás seguro? Esto barajará todas las cartas y reiniciará el turno, pero se mantendrán las puntuaciones actuales.')) {
        setCards(shuffleArray(CARDS_DATA).map(cardData => ({ ...cardData, revealed: false })));
        setCurrentTeamIndex(0);
        setSelectedCard(null);
        setIsAnswerVisible(false);
    }
  }, []);

  const winners = useMemo(() => {
    if (gameState !== GameState.End) return [];
    const maxScore = Math.max(...teams.map(t => t.score));
    if (maxScore === 0 && teams.every(t => t.score === 0)) return [];
    return teams.filter(t => t.score === maxScore);
  }, [gameState, teams]);


  const renderContent = () => {
    switch (gameState) {
      case GameState.Start:
        return <StartScreen onStart={handleStartSetup} />;
      case GameState.TeamSetup:
        return <TeamSetupScreen onGameStart={handleGameStart} />;
      case GameState.Playing:
      case GameState.End:
        return (
          <div className="flex flex-col h-full">
            <GameBoard cards={cards} onSelectCard={handleSelectCard} onShuffle={handleShuffleBoard} />
            <Scoreboard teams={teams} currentTeamId={teams[currentTeamIndex]?.id} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="bg-gray-900 text-white min-h-screen w-full flex flex-col items-center justify-center p-4 selection:bg-fuchsia-500 selection:text-white">
      <div className="w-full h-full max-w-7xl mx-auto">
        {renderContent()}
      </div>

      {selectedCard && (
        <Modal>
          {selectedCard.type === 'kaboom' ? (
            <div className="flex flex-col items-center justify-center text-center p-8">
               <BombIcon className="w-24 h-24 text-red-500 animate-pulse"/>
              <h2 className="text-7xl md:text-9xl font-black text-red-500 uppercase tracking-widest my-4" style={{ WebkitTextStroke: '2px white' }}>Kaboom!</h2>
              <p className="text-xl text-gray-300 mb-6">¡El equipo <span className="font-bold text-yellow-400">{teams[currentTeamIndex].name}</span> pierde todos sus puntos!</p>
              <button onClick={handleKaboom} className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                Continuar
              </button>
            </div>
          ) : (
            <div className="p-8 text-center max-w-2xl min-h-[20rem] flex flex-col justify-center items-center">
              <h3 className="text-5xl font-bold text-cyan-400 mb-6">{selectedCard.word}</h3>
              
              {!isAnswerVisible ? (
                  <div className="flex flex-col items-center animate-fadeIn">
                    <button 
                      onClick={() => setIsAnswerVisible(true)}
                      className="flex flex-col items-center justify-center w-48 h-32 bg-gray-800 rounded-lg border-2 border-dashed border-gray-600 hover:border-cyan-400 hover:text-cyan-400 transition-all group"
                      aria-label="Revelar respuesta"
                    >
                      <ShuffleIcon className="w-12 h-12 mb-2 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                      <span className="font-semibold">Revelar Respuesta</span>
                    </button>
                  </div>
                ) : (
                  <div className="animate-fadeIn w-full">
                    <p className="text-lg text-gray-300 bg-gray-800 p-4 rounded-lg mb-6">{selectedCard.answer}</p>
                    <div className="flex justify-center gap-4">
                      <button onClick={handleCorrectAnswer} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                        Correcto (+{selectedCard.points})
                      </button>
                      <button onClick={handleIncorrectAnswer} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                        Incorrecto
                      </button>
                    </div>
                  </div>
                )}
            </div>
          )}
        </Modal>
      )}

      {gameState === GameState.End && (
         <Modal>
            <div className="flex flex-col items-center justify-center text-center p-8">
                <TrophyIcon className="w-24 h-24 text-yellow-400"/>
                <h2 className="text-6xl font-black text-yellow-400 uppercase tracking-wider my-4">¡Fin del Juego!</h2>
                {winners.length > 0 ? (
                    <>
                        <p className="text-2xl text-gray-300 mb-2">{winners.length > 1 ? 'Los ganadores son:' : 'El ganador es:'}</p>
                        <p className="text-4xl font-bold text-white mb-6">{winners.map(w => w.name).join(' y ')}</p>
                    </>
                ) : (
                    <p className="text-2xl text-gray-300 mb-6">¡Buen intento a todos!</p>
                )}
                <h3 className="text-xl font-bold mb-4">Puntuaciones Finales</h3>
                <div className="space-y-2 text-lg w-64 mb-8">
                    {teams.sort((a,b) => b.score - a.score).map(team => (
                        <div key={team.id} className="flex justify-between bg-gray-700 p-2 rounded">
                            <span>{team.name}</span>
                            <span className="font-bold text-cyan-400">{team.score}</span>
                        </div>
                    ))}
                </div>
                <button onClick={handleResetGame} className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                  Jugar de Nuevo
                </button>
            </div>
         </Modal>
      )}
    </main>
  );
};

export default App;
