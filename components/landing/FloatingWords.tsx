'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

type FloatingItem = {
  id: string;
  word: string;
  left: number;
  top: number;
  fontSize: number;
  opacity: number;
  delay: number;
  duration: number;
  blur: boolean;
};

const WORDS = [
  'abate',
  'cogent',
  'laconic',
  'mitigate',
  'prudent',
  'venerate',
  'resolute',
  'ephemeral',
  'meticulous',
  'salient',
  'capricious',
  'tenuous',
  'lucid',
  'austere',
  'candid',
  'cursory',
  'censure',
  'diligent',
  'eloquent',
  'inherent',
  'rhetoric',
  'ubiquity',
  'zenith',
  'nuanced',
];

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const mulberry32 = (seed: number) => {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffle = <T,>(items: T[], rnd: () => number): T[] => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export default function FloatingWords({ seed }: { seed: number }) {
  const items = useMemo<FloatingItem[]>(() => {
    // Deterministic (seeded) placement prevents SSR/CSR hydration mismatches.
    const rnd = mulberry32(seed);
    const random = (min: number, max: number) => min + rnd() * (max - min);
    const shuffled = shuffle(WORDS, rnd);
    const count = 28;

    return Array.from({ length: count }, (_, index) => {
      const word = shuffled[index % shuffled.length];
      const left = clamp(random(2, 98), 2, 98);
      const top = clamp(random(6, 94), 6, 94);
      const fontSize = Math.round(random(12, 26));
      // Slightly higher opacity so motion reads as "floating" without being distracting.
      const opacity = Number(random(0.18, 0.32).toFixed(2));
      const delay = Number(random(0, 2.5).toFixed(2));
      const duration = Number(random(7.5, 13.5).toFixed(2));
      const blur = rnd() < 0.35;
      return {
        id: `${word}-${index}-${Math.round(left * 10)}-${Math.round(top * 10)}`,
        word,
        left,
        top,
        fontSize,
        opacity,
        delay,
        duration,
        blur,
      };
    });
  }, [seed]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <motion.span
          key={item.id}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            opacity: item.opacity,
            y: [0, -32, 0],
            x: [0, 18, 0],
            rotate: [-2, 2, -2],
          }}
          transition={{
            duration: item.duration,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: item.delay,
          }}
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            fontSize: `${item.fontSize}px`,
            filter: item.blur ? 'blur(0.4px)' : 'none',
          }}
          className="absolute select-none whitespace-nowrap font-medium tracking-wide text-blue-950/90 mix-blend-multiply drop-shadow-[0_10px_28px_rgba(37,99,235,0.18)]"
        >
          {item.word}
        </motion.span>
      ))}
    </div>
  );
}
