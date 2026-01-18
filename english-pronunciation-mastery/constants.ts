
import { MCQQuestion, PronunciationType } from './types';

export const RULES_DATA = [
  { sound: '/s/', rule: 'Tận cùng là các âm vô thanh: /p/, /k/, /f/, /t/, /θ/', mnemonic: 'Thời phong kiến phương tây', examples: 'stops, books, laughs, hats' },
  { sound: '/iz/', rule: 'Tận cùng là các âm xuýt: /s/, /z/, /∫/, /t∫/, /dʒ/, /ʒ/', mnemonic: 'Sóng gió chơi xe sh (z)', examples: 'misses, watches, changes' },
  { sound: '/z/', rule: 'Tận cùng là nguyên âm và các phụ âm hữu thanh còn lại', mnemonic: 'Các trường hợp còn lại', examples: 'plays, stands, loves' }
];

// Helper to determine category based on string logic provided
export const getWordCategory = (word: string): PronunciationType => {
  const clean = word.toLowerCase().trim();
  // Simplified rules for classification
  if (clean.endsWith('sh') || clean.endsWith('ch') || clean.endsWith('ss') || clean.endsWith('x') || clean.endsWith('ce') || clean.endsWith('ge') || clean.endsWith('ses') || clean.endsWith('xes')) {
    return '/iz/';
  }
  // Special handling for the 150 word list specifically if needed, 
  // but generally mapping common endings:
  const endsWithVoiceless = ['p', 'k', 't', 'f', 'th'];
  // Check characters before 's'/'es'
  let root = clean;
  if (clean.endsWith('es')) root = clean.slice(0, -2);
  else if (clean.endsWith('s')) root = clean.slice(0, -1);

  if (endsWithVoiceless.some(v => root.endsWith(v))) return '/s/';
  
  return '/z/';
};

export const MCQ_DATA: MCQQuestion[] = [
  // Set 1
  { id: 1, options: ['proofs', 'books', 'points', 'days'], correctIndex: 3 },
  { id: 2, options: ['helps', 'laughs', 'cooks', 'finds'], correctIndex: 3 },
  { id: 3, options: ['neighbors', 'friends', 'relatives', 'photographs'], correctIndex: 3 },
  { id: 4, options: ['snacks', 'follows', 'titles', 'writers'], correctIndex: 0 },
  { id: 5, options: ['streets', 'phones', 'books', 'makes'], correctIndex: 1 },
  { id: 6, options: ['cities', 'satellites', 'series', 'workers'], correctIndex: 1 },
  { id: 7, options: ['develops', 'takes', 'laughs', 'volumes'], correctIndex: 3 },
  { id: 8, options: ['phones', 'streets', 'books', 'breaks'], correctIndex: 0 },
  { id: 9, options: ['sleeps', 'slips', 'pays', 'hats'], correctIndex: 2 },
  { id: 10, options: ['nations', 'speakers', 'languages', 'minds'], correctIndex: 2 },
  // Set 2
  { id: 11, options: ['kisses', 'dances', 'boxes', 'goes'], correctIndex: 3 },
  { id: 12, options: ['washes', 'teaches', 'boxes', 'mistakes'], correctIndex: 3 },
  { id: 13, options: ['garages', 'boats', 'buses', 'cheeses'], correctIndex: 1 },
  { id: 14, options: ['wishes', 'practices', 'introduces', 'leaves'], correctIndex: 3 },
  { id: 15, options: ['grasses', 'stretches', 'comprises', 'potatoes'], correctIndex: 3 },
  { id: 16, options: ['churches', 'clothes', 'classes', 'beaches'], correctIndex: 1 },
  { id: 17, options: ['houses', 'faces', 'hates', 'places'], correctIndex: 2 },
  { id: 18, options: ['changes', 'mixes', 'apples', 'oranges'], correctIndex: 2 },
  { id: 19, options: ['causes', 'increases', 'likes', 'chooses'], correctIndex: 2 },
  { id: 20, options: ['resources', 'stages', 'preserves', 'focuses'], correctIndex: 2 },
  // Set 3
  { id: 21, options: ['devotes', 'suggests', 'provides', 'stops'], correctIndex: 2 },
  { id: 22, options: ['cloths', 'clothes', 'lengths', 'months'], correctIndex: 1 },
  { id: 23, options: ['breathes', 'breaths', 'bathes', 'teethes'], correctIndex: 1 },
  { id: 24, options: ['dreams', 'heals', 'kills', 'tasks'], correctIndex: 3 },
  { id: 25, options: ['resources', 'decorates', 'distinguishes', 'memorizes'], correctIndex: 1 },
  { id: 26, options: ['parents', 'brothers', 'weekends', 'feelings'], correctIndex: 0 },
  { id: 27, options: ['chores', 'dishes', 'houses', 'coaches'], correctIndex: 0 },
  { id: 28, options: ['tricks', 'decides', 'stickers', 'bags'], correctIndex: 0 },
  { id: 29, options: ['finishes', 'watches', 'pushes', 'likes'], correctIndex: 3 },
  { id: 30, options: ['wants', 'books', 'stops', 'sends'], correctIndex: 3 },
  // Set 4
  { id: 31, options: ['coughs', 'sings', 'stops', 'sleeps'], correctIndex: 1 },
  { id: 32, options: ['signs', 'profits', 'becomes', 'survives'], correctIndex: 1 },
  { id: 33, options: ['walks', 'steps', 'shuts', 'plays'], correctIndex: 3 },
  { id: 34, options: ['wishes', 'pushes', 'clothes', 'misses'], correctIndex: 2 },
  { id: 35, options: ['grasses', 'potatoes', 'tomatoes', 'goes'], correctIndex: 0 },
  { id: 36, options: ['numbers', 'calculates', 'contains', 'arrives'], correctIndex: 1 },
  { id: 37, options: ['laughs', 'ploughs', 'photographs', 'coughs'], correctIndex: 1 },
  { id: 38, options: ['serves', 'hopes', 'likes', 'writes'], correctIndex: 0 },
  { id: 39, options: ['envelops', 'tunes', 'units', 'topics'], correctIndex: 1 },
  { id: 40, options: ['miles', 'words', 'accidents', 'names'], correctIndex: 2 },
  // Set 5
  { id: 41, options: ['sports', 'plays', 'households', 'minds'], correctIndex: 0 },
  { id: 42, options: ['attempts', 'beliefs', 'looks', 'shares'], correctIndex: 3 },
  { id: 43, options: ['equalises', 'causes', 'geographies', 'centers'], correctIndex: 0 },
  { id: 44, options: ['generalises', 'prevents', 'pollutes', 'concepts'], correctIndex: 0 },
  { id: 45, options: ['knocks', 'weights', 'tricycles', 'roofs'], correctIndex: 2 },
  { id: 46, options: ['clubs', 'stamps', 'books', 'hats'], correctIndex: 0 },
  { id: 47, options: ['mentions', 'results', 'decisions', 'emissions'], correctIndex: 1 },
  { id: 48, options: ['ghosts', 'pets', 'laptops', 'bombs'], correctIndex: 3 },
  { id: 49, options: ['areas', 'combats', 'synthesises', 'environments'], correctIndex: 2 },
  { id: 50, options: ['trees', 'years', 'days', 'months'], correctIndex: 3 },
];

export const VOCAB_WORDS = [
  "stops", "plays", "watches", "wants", "needs", "likes", "washes", "kisses", "loves", "cooks",
  "sees", "goes", "misses", "helps", "opens", "closes", "knows", "dances", "walks", "sleeps",
  "cleans", "studies", "writes", "reads", "speaks", "listens", "brushes", "teaches", "learns", "eats",
  "drinks", "mixes", "fixes", "changes", "uses", "tables", "chairs", "lamps", "books", "pens",
  "boxes", "buses", "cars", "bikes", "maps", "photos", "cameras", "dishes", "glasses", "cups",
  "windows", "doors", "floors", "roofs", "walls", "plants", "trees", "flowers", "rivers", "lakes",
  "mountains", "hills", "parks", "streets", "roads", "bridges", "buildings", "houses", "flats", "rooms",
  "students", "teachers", "doctors", "nurses", "workers", "friends", "parents", "eyes", "ears", "lips",
  "hands", "legs", "arms", "fingers", "toes", "heads", "faces", "noses", "mouths", "cheeks",
  "ideas", "thoughts", "facts", "rules", "laws", "sizes", "ages", "prices", "costs", "jobs",
  "tasks", "goals", "dreams", "wishes", "hopes", "fears", "doubts", "views", "news", "sports",
  "games", "teams", "groups", "classes", "types", "kinds", "ways", "days", "months", "years",
  "times", "hours", "minutes", "seconds", "moments", "events", "places", "spaces", "cases", "bases",
  "phases", "causes", "reasons", "results", "effects", "problems", "solutions", "methods", "systems", "levels",
  "stages", "pages", "sentences", "words", "letters", "sounds", "noises", "voices", "choices", "pieces"
];
