
import React from 'react';
import { MysteryBox } from '../types';

interface BoxCardProps {
  box: MysteryBox;
  onPurchase: (box: MysteryBox) => void;
  isProcessing: boolean;
}

const BoxCard: React.FC<BoxCardProps> = ({ box, onPurchase, isProcessing }) => {
  return (
    <div className={`relative group p-1 rounded-3xl bg-gradient-to-br ${box.color} border transition-all duration-300 hover:scale-105`}>
      <div className="bg-zinc-950 rounded-[1.4rem] p-6 h-full flex flex-col items-center text-center">
        <div className="text-6xl mb-4 float-animation filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          {box.icon}
        </div>
        <h3 className="text-xl font-black uppercase mb-1 tracking-tight">{box.name}</h3>
        <p className="text-xs text-zinc-400 font-medium mb-4">{box.rarity}</p>
        <p className="text-sm text-zinc-300 mb-6 flex-grow">{box.description}</p>
        
        <div className="w-full flex items-center justify-between mt-auto">
          <div className="text-left">
            <span className="block text-[10px] text-zinc-500 uppercase font-bold">Precio</span>
            <span className="text-lg font-black tracking-tighter">${box.price} <span className="text-xs">AURA</span></span>
          </div>
          <button 
            disabled={isProcessing}
            onClick={() => onPurchase(box)}
            className="bg-fuchsia-600 hover:bg-fuchsia-500 disabled:bg-zinc-700 text-white px-6 py-2 rounded-xl font-black uppercase text-xs transition-colors"
          >
            {isProcessing ? 'Procesando...' : 'COMPRAR'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BoxCard;
