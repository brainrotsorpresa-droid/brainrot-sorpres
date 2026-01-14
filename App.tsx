
import React, { useState, useEffect } from 'react';
import { generateConstructionMeme, getConstructionExcuse } from './services/geminiService';

// The AIStudio type and window.aistudio property are pre-defined in the global scope of this environment.
// Removing the local declaration to avoid "Subsequent property declarations must have the same type" errors.

interface SavedMeme {
  id: string;
  url: string;
  aura: number;
}

const App: React.FC = () => {
  const [memeUrl, setMemeUrl] = useState<string | null>(null);
  const [memeVault, setMemeVault] = useState<SavedMeme[]>([]);
  const [excuse, setExcuse] = useState("Sincronizando el Rizz de los servidores...");
  const [loadingMeme, setLoadingMeme] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Instalando tuberías Skibidi...");
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  const statuses = [
    "Limpiando el Rizz...",
    "Pagando el Fanum Tax...",
    "Buscando a la gente de Ohio...",
    "Calibrando el Mewing...",
    "Instalando shaders de Aura...",
    "Afilando el código Sigma...",
    "Baneando NPCs del backend..."
  ];

  useEffect(() => {
    const checkKey = async () => {
      // Use the global aistudio object provided by the environment
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      } else {
        setHasApiKey(true);
      }
    };
    checkKey();
  }, []);

  useEffect(() => {
    if (hasApiKey === true) {
      fetchNewMeme();
      fetchNewExcuse();

      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 98) return 5; // Nunca termina
          return prev + Math.random() * 2;
        });
        setStatusText(statuses[Math.floor(Math.random() * statuses.length)]);
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [hasApiKey]);

  const fetchNewMeme = async () => {
    if (loadingMeme) return;
    setLoadingMeme(true);
    try {
      const url = await generateConstructionMeme();
      if (url) {
        if (memeUrl) {
          setMemeVault(prev => [{ id: Date.now().toString(), url: memeUrl, aura: Math.floor(Math.random() * 500) }, ...prev].slice(0, 10));
        }
        setMemeUrl(url);
        fetchNewExcuse();
      }
    } catch (e: any) {
      // Handle the case where the API key is invalid or not found
      if (e.message?.includes("Requested entity was not found.")) {
        setHasApiKey(false);
      }
    } finally {
      setLoadingMeme(false);
    }
  };

  const fetchNewExcuse = async () => {
    const text = await getConstructionExcuse();
    if (text) setExcuse(text);
  };

  const giveAura = (id: string) => {
    setMemeVault(prev => prev.map(m => m.id === id ? { ...m, aura: m.aura + 100 } : m));
  };

  if (hasApiKey === false) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8 text-center border-[20px] border-yellow-500">
        <div className="text-8xl mb-6 animate-bounce">🚧</div>
        <h1 className="text-5xl font-black uppercase mb-4 italic tracking-tighter">NECESITAMOS GASOLINA (API KEY)</h1>
        <p className="max-w-md text-zinc-400 font-bold mb-8">
          Para generar estos memes de nivel industrial, necesitas una API Key configurada. 
        </p>
        <button 
          onClick={async () => { 
            // Trigger the key selection dialog and assume success to avoid race conditions
            await window.aistudio.openSelectKey(); 
            setHasApiKey(true); 
          }}
          className="bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-5 rounded-none font-black uppercase text-xl transform -rotate-2 hover:rotate-0 transition-transform shadow-[10px_10px_0px_#000]"
        >
          SELECCIONAR KEY
        </button>
      </div>
    );
  }

  if (hasApiKey === null) return <div className="min-h-screen bg-black flex items-center justify-center"><div className="w-20 h-20 border-8 border-yellow-500 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-zinc-950 text-white font-sans selection:bg-yellow-500 selection:text-black">
      {/* Luces de emergencia en esquinas */}
      <div className="fixed top-0 left-0 w-32 h-32 bg-red-600/20 blur-3xl animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-32 h-32 bg-yellow-600/20 blur-3xl animate-pulse pointer-events-none"></div>

      {/* Top Marquee */}
      <div className="h-12 caution-tape w-[200%] border-y-4 border-black flex items-center shrink-0 z-50 overflow-hidden">
        <div className="whitespace-nowrap flex animate-[marquee_15s_linear_infinite] gap-12 font-black italic uppercase text-xl items-center text-black">
          <span>🚧 PELIGRO: OBRA SIGMA 🚧</span>
          <span>NO PASAR SIN PERMISO DE OHIO</span>
          <span>SITIO EN CONSTRUCCIÓN</span>
          <span>EXCESO DE RIZZ DETECTADO</span>
          <span>🚧 PELIGRO: OBRA SIGMA 🚧</span>
          <span>NO PASAR SIN PERMISO DE OHIO</span>
        </div>
      </div>

      <main className="flex-grow flex flex-col items-center py-12 px-6 z-10 max-w-7xl mx-auto w-full">
        {/* Hero Area */}
        <div className="text-center mb-10 w-full">
          <div className="flex justify-center gap-4 mb-4">
            <i className="fa-solid fa-triangle-exclamation text-5xl text-yellow-500 animate-pulse"></i>
            <i className="fa-solid fa-helmet-safety text-5xl text-yellow-500"></i>
            <i className="fa-solid fa-screwdriver-wrench text-5xl text-yellow-500 animate-pulse"></i>
          </div>
          <h1 className="text-5xl md:text-9xl font-black italic tracking-tighter uppercase leading-[0.85] mb-6">
            ESTAMOS <span className="text-yellow-500 underline decoration-wavy">COCINANDO</span>
          </h1>
          <div className="bg-white text-black px-6 py-3 inline-block font-black skew-x-[-6deg] text-lg md:text-2xl border-4 border-yellow-500 shadow-[8px_8px_0px_#fbbf24]">
             "{excuse}"
          </div>
        </div>

        {/* Featured Meme Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8 flex flex-col items-center">
            <div className="relative w-full aspect-square md:aspect-video lg:aspect-[16/10] bg-zinc-900 border-8 border-zinc-800 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
              {loadingMeme ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 bg-zinc-900/90 backdrop-blur-sm z-20">
                  <div className="w-24 h-24 border-8 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
                  <div className="text-center">
                    <p className="text-3xl font-black uppercase italic tracking-widest text-yellow-500">GENERANDO BRAINROT...</p>
                    <p className="text-zinc-500 font-bold uppercase mt-2">Nivel de Rizz: Crítico</p>
                  </div>
                </div>
              ) : (
                <>
                  <img src={memeUrl || ''} className="w-full h-full object-cover" alt="Brainrot Featured" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="bg-yellow-500 text-black p-4 font-black italic uppercase leading-tight transform -rotate-1 max-w-xs">
                      EL MEME DEFINITIVO DE LA OBRA
                    </div>
                    <button 
                      onClick={fetchNewMeme}
                      className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-full font-black uppercase text-xl shadow-[0_0_20px_rgba(220,38,38,0.5)] transform hover:scale-105 transition-all active:scale-95"
                    >
                      ¡GENERAR OTRO!
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Progress Bar Area */}
            <div className="w-full mt-8 bg-zinc-900/50 p-6 rounded-2xl border-2 border-zinc-800">
              <div className="flex justify-between items-center mb-3">
                <span className="text-yellow-500 font-black uppercase italic tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full animate-ping"></span>
                  {statusText}
                </span>
                <span className="text-4xl font-black italic text-white">{Math.floor(progress)}%</span>
              </div>
              <div className="h-10 bg-black rounded-xl overflow-hidden p-1 border border-zinc-700">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-lg transition-all duration-1000 ease-out relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 caution-tape opacity-30"></div>
                </div>
              </div>
              <p className="text-center mt-3 text-zinc-500 font-bold text-xs uppercase tracking-widest">
                Estado: El servidor está haciendo Mewing, por favor espere.
              </p>
            </div>
          </div>

          {/* Meme Vault / History Sidebar */}
          <div className="lg:col-span-4 w-full h-full flex flex-col">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 flex items-center gap-2">
              <i className="fa-solid fa-vault text-yellow-500"></i> MEME VAULT
            </h3>
            <div className="bg-zinc-900/50 border-2 border-zinc-800 rounded-3xl p-4 flex flex-col gap-4 max-h-[600px] overflow-y-auto custom-scrollbar">
              {memeVault.length === 0 ? (
                <div className="py-20 text-center text-zinc-700 flex flex-col items-center">
                  <i className="fa-solid fa-box-open text-4xl mb-4 opacity-20"></i>
                  <p className="font-bold uppercase tracking-widest">Bóveda vacía.<br/>Genera memes para llenarla.</p>
                </div>
              ) : (
                memeVault.map((meme) => (
                  <div key={meme.id} className="group relative bg-black border border-zinc-800 p-2 rounded-xl hover:border-yellow-500 transition-all cursor-pointer">
                    <img src={meme.url} className="w-full aspect-square object-cover rounded-lg" alt="Vault Meme" />
                    <div className="absolute top-4 right-4 bg-yellow-500 text-black px-2 py-1 rounded font-black text-[10px] shadow-lg">
                      {meme.aura} AURA
                    </div>
                    <div className="mt-2 flex justify-between items-center px-1">
                      <span className="text-[10px] font-bold text-zinc-500">#{meme.id.slice(-4)}</span>
                      <button 
                        onClick={() => giveAura(meme.id)}
                        className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1 rounded-full font-black uppercase transition-colors"
                      >
                        +AURA
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Marquee (Reverse) */}
      <div className="h-12 caution-tape w-[200%] border-y-4 border-black flex items-center shrink-0 z-50 overflow-hidden mt-auto">
        <div className="whitespace-nowrap flex animate-[marquee_20s_linear_infinite] gap-12 font-black italic uppercase text-xl items-center text-black" style={{ animationDirection: 'reverse' }}>
          <span>OBRA EN PROGRESO • NO MEW EN ZONA DE TRABAJO • FANUM TAX ENTRADA 10% • </span>
          <span>OBRA EN PROGRESO • NO MEW EN ZONA DE TRABAJO • FANUM TAX ENTRADA 10% • </span>
          <span>OBRA EN PROGRESO • NO MEW EN ZONA DE TRABAJO • FANUM TAX ENTRADA 10% • </span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #000;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #fbbf24;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
};

export default App;
