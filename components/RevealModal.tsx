
import React, { useEffect, useState } from 'react';
import { BrainrotItem } from '../types';

interface RevealModalProps {
  item: BrainrotItem | null;
  onClose: () => void;
}

const RevealModal: React.FC<RevealModalProps> = ({ item, onClose }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (item) {
      const timer = setTimeout(() => setShowContent(true), 1500);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
      {!showContent ? (
        <div className="text-center">
          <div className="text-8xl mb-8 animate-bounce">📦</div>
          <h2 className="text-4xl font-black uppercase tracking-tighter animate-pulse">
            ABRIENDO PAQUETE...
          </h2>
          <p className="mt-4 text-zinc-400 font-medium italic">"Calculating your Rizz level..."</p>
        </div>
      ) : (
        <div className="max-w-md w-full bg-zinc-900 border-2 border-fuchsia-500 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(192,38,211,0.5)] animate-in fade-in zoom-in duration-500">
          <div className="relative h-64 overflow-hidden">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase border border-white/20">
              {item.rarity}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-zinc-900 to-transparent">
              <h2 className="text-2xl font-black uppercase tracking-tighter leading-none">{item.name}</h2>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex gap-4 mb-4">
              <div className="flex-1 bg-zinc-800 p-3 rounded-2xl border border-zinc-700">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold">Aura Score</span>
                <span className={`text-xl font-black tracking-tighter ${item.auraScore > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {item.auraScore > 0 ? '+' : ''}{item.auraScore}
                </span>
              </div>
              <div className="flex-1 bg-zinc-800 p-3 rounded-2xl border border-zinc-700">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold">Certificado</span>
                <span className="text-lg font-mono font-bold tracking-tighter text-zinc-300">
                  #{item.certificateId}
                </span>
              </div>
            </div>
            
            <p className="text-zinc-400 text-sm leading-relaxed mb-6 italic">
              "{item.description}"
            </p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={onClose}
                className="w-full bg-white text-black py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-zinc-200 transition-colors"
              >
                CERRAR (W)
              </button>
              <button className="text-zinc-500 text-xs font-bold hover:text-white transition-colors">
                Compartir en TikTok / Reels
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RevealModal;
