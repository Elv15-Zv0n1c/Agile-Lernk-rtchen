import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { glossary } from './glossary';
import { RotateCcw, Check, X, ArrowRight, GraduationCap } from 'lucide-react';

interface Card {
  term: string;
  definition: string;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(() => Math.floor(Math.random() * glossary.length));
  const [isFlipped, setIsFlipped] = useState(false);
  const [seenIndices, setSeenIndices] = useState<Set<number>>(new Set([currentIndex]));
  
  const currentCard = glossary[currentIndex];

  const handleNextCard = useCallback(() => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * glossary.length);
    } while (nextIndex === currentIndex && glossary.length > 1);

    setIsFlipped(false);
    setCurrentIndex(nextIndex);
    setSeenIndices(prev => new Set(prev).add(nextIndex));
  }, [currentIndex]);

  const handleRestart = useCallback(() => {
    const startIndex = Math.floor(Math.random() * glossary.length);
    setCurrentIndex(startIndex);
    setIsFlipped(false);
    setSeenIndices(new Set([startIndex]));
  }, []);

  const progress = Math.min(seenIndices.size, glossary.length);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8 flex flex-col items-center justify-center">
      {/* Header */}
      <header className="mb-8 text-center max-w-md w-full">
        <div className="flex items-center justify-center gap-2 mb-2 text-teal-600">
          <GraduationCap size={32} />
          <h1 className="text-3xl font-bold tracking-tight">Agile Lernkärtchen</h1>
        </div>
        <p className="text-slate-500 text-sm">Meistere die Welt der Agilität, Karte für Karte.</p>
      </header>

      {/* Progress Indicator */}
      <div className="w-full max-w-md mb-6">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fortschritt</span>
          <span className="text-sm font-medium text-teal-600">{progress} von {glossary.length} Karten gesehen</span>
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-teal-500" 
            initial={{ width: 0 }}
            animate={{ width: `${(progress / glossary.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Card Container */}
      <div className="relative w-full max-w-md perspective-1000 aspect-[4/5] md:aspect-[3/2] cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
        <motion.div
          className="w-full h-full relative preserve-3d"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl shadow-slate-200 flex flex-col items-center justify-center p-8 text-center border border-slate-100">
            <span className="text-xs font-bold text-teal-500 uppercase tracking-widest mb-4">Begriff</span>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 leading-tight">
              {currentCard.term}
            </h2>
            <div className="absolute bottom-8 text-slate-300 group-hover:text-teal-400 transition-colors flex flex-col items-center gap-1">
              <span className="text-[10px] uppercase font-bold tracking-tighter">Klicken zum Umdrehen</span>
              <RotateCcw size={16} />
            </div>
          </div>

          {/* Back */}
          <div 
            className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl shadow-slate-200 flex flex-col items-center justify-center p-8 border border-slate-100 overflow-y-auto"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <span className="text-xs font-bold text-teal-500 uppercase tracking-widest mb-4">Definition</span>
            <p className="text-base md:text-lg text-slate-700 leading-relaxed">
              {currentCard.definition}
            </p>
            <div className="absolute bottom-6 left-0 right-0 px-8 flex justify-between items-center text-slate-400">
               <span className="text-[10px] uppercase font-bold tracking-tighter">{currentCard.term}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Buttons */}
      <div className="mt-8 mb-12 flex flex-wrap justify-center gap-4 w-full max-w-md">
        <button
          onClick={(e) => { e.stopPropagation(); handleNextCard(); }}
          className="flex-1 min-w-[200px] flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-teal-100"
          id="next-btn"
        >
          <span>Nächste Karte</span>
          <ArrowRight size={20} />
        </button>
        
        <div className="flex gap-4 w-full">
          <button
            onClick={(e) => { e.stopPropagation(); handleNextCard(); }}
            className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-green-50 text-green-600 border-2 border-green-100 font-bold py-3 px-4 rounded-xl transition-all active:scale-95"
            id="known-btn"
          >
            <Check size={20} />
            <span>Gewusst</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleNextCard(); }}
            className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-orange-50 text-orange-600 border-2 border-orange-100 font-bold py-3 px-4 rounded-xl transition-all active:scale-95"
            id="learn-btn"
          >
            <X size={20} />
            <span>Noch lernen</span>
          </button>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); handleRestart(); }}
          className="mt-4 flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors text-sm font-medium"
          id="restart-btn"
        >
          <RotateCcw size={14} />
          <span>Session neu starten</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-8 pb-4 text-center px-4">
        <a 
          href="https://www.youtube.com/@ElvisZvonicKnowledge" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[10px] md:text-xs text-slate-400 hover:text-teal-600 transition-colors inline-flex flex-wrap justify-center items-center gap-1.5"
        >
          <span>Gefällt dir diese App? Unterstütze den Ersteller mit einem 👍 auf YouTube:</span>
          <span className="font-bold underline decoration-slate-200 underline-offset-2">@ElvisZvonicKnowledge</span>
        </a>
      </footer>

      {/* Custom Styles for 3D flip if not fully handled by tailwind classes */}
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
}
