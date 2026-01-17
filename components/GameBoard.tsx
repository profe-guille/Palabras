
import React from 'react';
import { Card } from '../types';
import { ShuffleIcon } from './icons/Icons';

interface GameBoardProps {
  cards: Card[];
  onSelectCard: (cardId: number) => void;
  onShuffle: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ cards, onSelectCard, onShuffle }) => {
  return (
    <div className="flex-grow p-4 md:p-8 flex flex-col">
       <div className="flex justify-end mb-4">
            <button 
                onClick={onShuffle}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg flex items-center gap-2 transition-transform transform hover:scale-105"
                aria-label="Barajar tablero y reiniciar ronda"
            >
                <ShuffleIcon className="w-5 h-5"/>
                Barajar Tablero
            </button>
        </div>
      <div className="grid grid-cols-5 gap-2 md:gap-4 flex-grow">
        {cards.map((card, index) => (
          <button
            key={card.id}
            onClick={() => onSelectCard(card.id)}
            disabled={card.revealed}
            className={`
              aspect-square rounded-lg flex items-center justify-center 
              font-black text-4xl md:text-5xl transition-all duration-300
              ${
                card.revealed
                  ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white cursor-pointer shadow-lg hover:shadow-fuchsia-500/50 hover:scale-105 transform perspective-1000'
              }
            `}
            aria-label={`Tarjeta número ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GameBoard;
