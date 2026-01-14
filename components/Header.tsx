
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-fuchsia-600 rounded-lg flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(192,38,211,0.5)]">
            🚽
          </div>
          <h1 className="text-2xl font-black tracking-tighter gradient-text">
            BRAINROT SHOP
          </h1>
        </div>
        <nav className="hidden md:flex gap-6 font-bold text-sm uppercase">
          <a href="#" className="hover:text-fuchsia-500 transition-colors">Drops</a>
          <a href="#" className="hover:text-fuchsia-500 transition-colors">Líderes de Aura</a>
          <a href="#" className="hover:text-fuchsia-500 transition-colors">Mewing Club</a>
        </nav>
        <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform">
          Conectar Wallet
        </button>
      </div>
    </header>
  );
};

export default Header;
