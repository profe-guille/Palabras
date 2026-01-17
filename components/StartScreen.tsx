
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-4 animate-fadeIn">
      <div className="absolute inset-0 bg-grid-fuchsia-500/[0.2] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
      <h1 className="text-6xl md:text-8xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400">
        Clasifica
      </h1>
      <h2 className="text-7xl md:text-9xl font-black uppercase text-white mb-6" style={{ WebkitTextStroke: '2px #a855f7' }}>
        o... ¡Kaboom!
      </h2>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
        ¡Prepárate para un desafío de clasificación de palabras! Reúne a tus equipos y demuestra quién sabe más. Pero ten cuidado... ¡la carta KABOOM puede cambiarlo todo!
      </p>
      <button
        onClick={onStart}
        className="text-2xl font-bold bg-fuchsia-600 text-white py-4 px-10 rounded-xl shadow-lg shadow-fuchsia-500/50 transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-fuchsia-500/50"
      >
        ¡A Jugar!
      </button>
    </div>
  );
};

export default StartScreen;
