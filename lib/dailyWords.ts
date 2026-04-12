import type { CoefficientWord, DailyVariables } from '../types';

const WORD_BANK: CoefficientWord[] = [
  {
    id: '1',
    word: 'abate',
    phonetic: '/uh-BEYT/',
    partOfSpeech: 'verb',
    definition: 'to become less intense or widespread',
    synonyms: ['subside', 'diminish', 'decrease'],
    example: 'The rain finally began to abate after midnight.',
  },
  {
    id: '2',
    word: 'cogent',
    phonetic: '/KOH-juhnt/',
    partOfSpeech: 'adjective',
    definition: 'clear, logical, and convincing',
    synonyms: ['compelling', 'persuasive', 'sound'],
    example: 'She presented a cogent argument for changing the policy.',
  },
  {
    id: '3',
    word: 'laconic',
    phonetic: '/luh-KON-ik/',
    partOfSpeech: 'adjective',
    definition: 'using very few words',
    synonyms: ['concise', 'brief', 'terse'],
    example: 'His laconic reply left the panel wanting more detail.',
  },
  {
    id: '4',
    word: 'mitigate',
    phonetic: '/MIT-i-geyt/',
    partOfSpeech: 'verb',
    definition: 'to make something less severe or painful',
    synonyms: ['alleviate', 'reduce', 'ease'],
    example: 'The team took steps to mitigate the security risk.',
  },
  {
    id: '5',
    word: 'prudent',
    phonetic: '/PROO-dnt/',
    partOfSpeech: 'adjective',
    definition: 'acting with care and good judgment',
    synonyms: ['wise', 'sensible', 'cautious'],
    example: 'Saving early is a prudent financial habit for students.',
  },
  {
    id: '6',
    word: 'venerate',
    phonetic: '/VEN-uh-rayt/',
    partOfSpeech: 'verb',
    definition: 'to regard with deep respect',
    synonyms: ['revere', 'honor', 'esteem'],
    example: 'Many people venerate pioneers who improved public health.',
  },
  {
    id: '7',
    word: 'resolute',
    phonetic: '/REZ-uh-loot/',
    partOfSpeech: 'adjective',
    definition: 'admirably purposeful and determined',
    synonyms: ['steadfast', 'firm', 'determined'],
    example: 'Despite setbacks, she remained resolute in her goals.',
  },
  {
    id: '8',
    word: 'ephemeral',
    phonetic: '/ih-FEM-er-uhl/',
    partOfSpeech: 'adjective',
    definition: 'lasting for a very short time',
    synonyms: ['fleeting', 'transient', 'brief'],
    example: 'Social media trends can be surprisingly ephemeral.',
  },
  {
    id: '9',
    word: 'advocate',
    phonetic: '/AD-vuh-kit/',
    partOfSpeech: 'noun',
    definition: 'a person who publicly supports a cause',
    synonyms: ['supporter', 'champion', 'proponent'],
    example: 'He became a strong advocate for open-source education.',
  },
  {
    id: '10',
    word: 'meticulous',
    phonetic: '/muh-TIK-yuh-luhs/',
    partOfSpeech: 'adjective',
    definition: 'showing great attention to detail',
    synonyms: ['thorough', 'careful', 'precise'],
    example: 'Her meticulous notes made exam review much easier.',
  },
];

const DAILY_WORD_COUNT = 5;

const toDaySeed = (date: Date): number => {
  const key = `${date.getUTCFullYear()}-${date.getUTCMonth() + 1}-${date.getUTCDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash << 5) - hash + key.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const rotateBank = (seed: number): CoefficientWord[] => {
  const start = seed % WORD_BANK.length;
  return [...WORD_BANK.slice(start), ...WORD_BANK.slice(0, start)];
};

export const getDailyVariables = (date: Date = new Date()): DailyVariables => {
  const seed = toDaySeed(date);
  return rotateBank(seed).slice(0, DAILY_WORD_COUNT);
};

export const getDailySecretWord = (dailyWords: DailyVariables, date: Date = new Date()): CoefficientWord => {
  const seed = toDaySeed(date);
  return dailyWords[seed % dailyWords.length];
};
