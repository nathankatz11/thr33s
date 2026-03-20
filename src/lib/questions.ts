import { Question } from './types';

export const QUESTION_BANK: Question[] = [
  // ===== EASY (Round 1) — id 1-10 =====
  {
    id: 1,
    text: "Which of these is the correct spelling?",
    choices: ["Matthew McConaughey", "Mathew McConaughay", "Matthew McConaughay"],
    correctIndex: 0,
  },
  {
    id: 2,
    text: "Choose the iPhone 1 release year",
    choices: ["2006", "2007", "2008"],
    correctIndex: 1,
    imageUrl: "/images/phone.jpg",
  },
  {
    id: 3,
    text: "Which planet is the 3rd from the Sun?",
    choices: ["Venus", "Mars", "Earth"],
    correctIndex: 2,
    imageUrl: "/images/earth.jpg",
  },
  {
    id: 4,
    text: "How many sides does a triangle have?",
    choices: ["3", "4", "5"],
    correctIndex: 0,
  },
  {
    id: 5,
    text: "Which of these is a primary color?",
    choices: ["Green", "Orange", "Blue"],
    correctIndex: 2,
  },
  {
    id: 6,
    text: "What is 3 × 3?",
    choices: ["6", "9", "12"],
    correctIndex: 1,
  },
  {
    id: 7,
    text: "Who painted the Mona Lisa?",
    choices: ["Michelangelo", "Leonardo da Vinci", "Raphael"],
    correctIndex: 1,
    imageUrl: "/images/painting.jpg",
  },
  {
    id: 8,
    text: "Which country has 3 colors in its flag: green, white, and red?",
    choices: ["France", "Italy", "Germany"],
    correctIndex: 1,
    imageUrl: "/images/flag-italy.jpg",
  },
  {
    id: 9,
    text: "What is the 3rd letter of the alphabet?",
    choices: ["B", "D", "C"],
    correctIndex: 2,
  },
  {
    id: 10,
    text: "Which of these animals has 3 hearts?",
    choices: ["Shark", "Octopus", "Dolphin"],
    correctIndex: 1,
    imageUrl: "/images/octopus.jpg",
  },

  // ===== MEDIUM (Round 2) — id 11-20 =====
  {
    id: 11,
    text: "Who was the 3rd President of the United States?",
    choices: ["John Adams", "Thomas Jefferson", "James Madison"],
    correctIndex: 1,
  },
  {
    id: 12,
    text: "What is 3 cubed?",
    choices: ["9", "18", "27"],
    correctIndex: 2,
  },
  {
    id: 13,
    text: "Which movie trilogy grossed the most worldwide?",
    choices: ["Lord of the Rings", "The Dark Knight", "Star Wars (Original)"],
    correctIndex: 0,
  },
  {
    id: 14,
    text: "Choose the shortest actor",
    choices: ["Daniel Radcliffe (5'5\")", "Tom Cruise (5'7\")", "Robert Downey Jr. (5'9\")"],
    correctIndex: 0,
  },
  {
    id: 15,
    text: "What is the 3rd most spoken language in the world?",
    choices: ["Hindi", "English", "Spanish"],
    correctIndex: 1,
  },
  {
    id: 16,
    text: "Which element has atomic number 3?",
    choices: ["Helium", "Lithium", "Beryllium"],
    correctIndex: 1,
    imageUrl: "/images/chemistry.jpg",
  },
  {
    id: 17,
    text: "In bowling, 3 strikes in a row is called a…",
    choices: ["Hat trick", "Turkey", "Triple"],
    correctIndex: 1,
    imageUrl: "/images/bowling.jpg",
  },
  {
    id: 18,
    text: "Which band had the hit song 'Three Little Birds'?",
    choices: ["The Beatles", "Bob Marley & The Wailers", "The Beach Boys"],
    correctIndex: 1,
  },
  {
    id: 19,
    text: "How many bones are in the human ear?",
    choices: ["2", "3", "4"],
    correctIndex: 1,
  },
  {
    id: 20,
    text: "What is the 3rd sign of the zodiac?",
    choices: ["Taurus", "Gemini", "Aries"],
    correctIndex: 1,
    imageUrl: "/images/zodiac.jpg",
  },

  // ===== HARD (Round 3) — id 21-30 =====
  {
    id: 21,
    text: "Choose America's 3rd best-selling candy",
    choices: ["Snickers", "Reese's", "M&M's"],
    correctIndex: 2,
    imageUrl: "/images/candy.jpg",
  },
  {
    id: 22,
    text: "What is the 3rd largest ocean on Earth?",
    choices: ["Indian Ocean", "Arctic Ocean", "Atlantic Ocean"],
    correctIndex: 0,
  },
  {
    id: 23,
    text: "In Roman numerals, what is 333?",
    choices: ["CCCXXXIII", "XXXCIII", "CCCXIIIII"],
    correctIndex: 0,
  },
  {
    id: 24,
    text: "Which of these countries has exactly 3 time zones?",
    choices: ["Chile", "Mexico", "Australia"],
    correctIndex: 0,
  },
  {
    id: 25,
    text: "What was the 3rd Marvel Cinematic Universe film released?",
    choices: ["Thor", "Iron Man 2", "The Incredible Hulk"],
    correctIndex: 1,
  },
  {
    id: 26,
    text: "The number 3 is the only prime that is one less than a…",
    choices: ["Perfect square", "Cube", "Fibonacci number"],
    correctIndex: 0,
  },
  {
    id: 27,
    text: "Which city hosted the 3rd modern Olympic Games (1904)?",
    choices: ["London", "Paris", "St. Louis"],
    correctIndex: 2,
  },
  {
    id: 28,
    text: "How many Harry Potter books have a number in the title?",
    choices: ["0", "1", "3"],
    correctIndex: 0,
  },
  {
    id: 29,
    text: "What is the 3rd most abundant gas in Earth's atmosphere?",
    choices: ["Carbon Dioxide", "Argon", "Oxygen"],
    correctIndex: 1,
  },
  {
    id: 30,
    text: "Which of these has exactly 3 Michelin stars' maximum rating?",
    choices: ["Hotels", "Restaurants", "Airlines"],
    correctIndex: 1,
  },

  // ===== FINAL (Hardest) — id 31-35 =====
  {
    id: 31,
    text: "What is the 33rd digit of Pi?",
    choices: ["8", "3", "0"],
    correctIndex: 0,
  },
  {
    id: 32,
    text: "Which country has won exactly 3 FIFA World Cups?",
    choices: ["Argentina", "France", "Germany"],
    correctIndex: 0,
    imageUrl: "/images/trophy.jpg",
  },
  {
    id: 33,
    text: "In the Dewey Decimal System, what does 300 represent?",
    choices: ["Science", "Social Sciences", "History"],
    correctIndex: 1,
  },
  {
    id: 34,
    text: "What is the 3rd most visited website in the world?",
    choices: ["Facebook", "YouTube", "Wikipedia"],
    correctIndex: 0,
  },
  {
    id: 35,
    text: "How many Triple Crown winners are there in horse racing history?",
    choices: ["3", "9", "13"],
    correctIndex: 2,
  },
];

// Seeded random using the current date
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function getDailySeed(): number {
  const now = new Date();
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

export function getGameQuestions(): Question[] {
  const rand = seededRandom(getDailySeed());
  const seededShuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const easy = QUESTION_BANK.filter((q) => q.id <= 10);
  const medium = QUESTION_BANK.filter((q) => q.id > 10 && q.id <= 20);
  const hard = QUESTION_BANK.filter((q) => q.id > 20 && q.id <= 30);
  const final = QUESTION_BANK.filter((q) => q.id > 30);

  return [
    ...seededShuffle(easy).slice(0, 3),
    ...seededShuffle(medium).slice(0, 3),
    ...seededShuffle(hard).slice(0, 3),
    ...seededShuffle(final).slice(0, 1),
  ];
}
