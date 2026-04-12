'use client';

import { motion, useMotionValue, useTransform, useAnimation, PanInfo } from 'framer-motion';

// Changed to a relative path to bypass any Next.js alias routing issues.
// Assuming SwipeCard.tsx is in /components/learn/ and types.ts is in the root.
import { CoefficientWord } from '../../types';

interface SwipeCardProps {
  wordData: CoefficientWord;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

export default function SwipeCard({ wordData, onSwipeLeft, onSwipeRight }: SwipeCardProps) {
  const controls = useAnimation();
  
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const leftGlowOpacity = useTransform(x, [-100, -20], [1, 0]);
  const rightGlowOpacity = useTransform(x, [20, 100], [0, 1]);

  // Replaced 'any' with explicit types provided by Framer Motion and React
  const handleDragEnd = async (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    
    if (info.offset.x > swipeThreshold) {
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.3 } });
      onSwipeRight();
    } else if (info.offset.x < -swipeThreshold) {
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.3 } });
      onSwipeLeft();
    } else {
      controls.start({ x: 0, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      animate={controls}
      whileTap={{ scale: 0.95, cursor: "grabbing" }}
      className="relative w-full max-w-md h-96 bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col justify-center cursor-grab shadow-2xl overflow-hidden"
    >
      <motion.div 
        style={{ opacity: rightGlowOpacity }} 
        className="absolute inset-0 border-4 border-emerald-500/50 rounded-2xl pointer-events-none" 
      />
      <motion.div 
        style={{ opacity: leftGlowOpacity }} 
        className="absolute inset-0 border-4 border-rose-500/50 rounded-2xl pointer-events-none" 
      />

      <div className="space-y-4 pointer-events-none">
        <div className="flex justify-between items-baseline border-b border-zinc-800 pb-4">
          <h2 className="text-5xl font-serif tracking-tight text-white">{wordData.word}</h2>
          <span className="text-zinc-500 font-mono text-sm tracking-wider">{wordData.phonetic}</span>
        </div>
        
        <p className="text-emerald-400/80 text-sm font-medium tracking-widest uppercase">
          {wordData.partOfSpeech}
        </p>
        
        <p className="text-zinc-300 text-lg leading-relaxed">
          {wordData.definition}
        </p>
        
        <div className="pt-4 mt-auto">
          {/* Swapped raw quotes for HTML entities */}
          <p className="text-zinc-500 italic text-sm">
            &quot;{wordData.example}&quot;
          </p>
        </div>
      </div>
    </motion.div>
  );
}