export type Verse = {
  id: string;
  text: string;
  source: string;
  religion: string;
  category: string;
};

const geeta: Verse[] = [
  { id: "g1", text: "You have the right to perform your prescribed duty, but you are not entitled to the fruits of action.", source: "Bhagavad Gita 2.47", religion: "Hindu", category: "geeta" },
  { id: "g2", text: "For the soul there is neither birth nor death at any time.", source: "Bhagavad Gita 2.20", religion: "Hindu", category: "geeta" },
  { id: "g3", text: "Whenever there is a decline in righteousness, I manifest myself on earth.", source: "Bhagavad Gita 4.7", religion: "Hindu", category: "geeta" },
  { id: "g4", text: "Set thy heart upon thy work, but never on its reward.", source: "Bhagavad Gita 2.47", religion: "Hindu", category: "geeta" },
];

const ramayana: Verse[] = [
  { id: "r1", text: "A person should not abandon dharma even in the face of death.", source: "Ramayana", religion: "Hindu", category: "ramayana" },
  { id: "r2", text: "Truth and righteousness are the highest virtues.", source: "Ramayana", religion: "Hindu", category: "ramayana" },
  { id: "r3", text: "Service to others is the highest form of worship.", source: "Ramayana", religion: "Hindu", category: "ramayana" },
  { id: "r4", text: "Forgiveness is the ornament of the strong.", source: "Ramayana", religion: "Hindu", category: "ramayana" },
];

const christian: Verse[] = [
  { id: "c1", text: "For God so loved the world that he gave his one and only Son.", source: "John 3:16", religion: "Christian", category: "christian" },
  { id: "c2", text: "The Lord is my shepherd; I shall not want.", source: "Psalm 23:1", religion: "Christian", category: "christian" },
  { id: "c3", text: "I can do all things through Christ who strengthens me.", source: "Philippians 4:13", religion: "Christian", category: "christian" },
  { id: "c4", text: "Love your neighbor as yourself.", source: "Matthew 22:39", religion: "Christian", category: "christian" },
  { id: "c5", text: "Be strong and courageous, for the Lord your God will be with you.", source: "Joshua 1:9", religion: "Christian", category: "christian" },
];

const other: Verse[] = [
  { id: "o1", text: "Indeed, with hardship comes ease.", source: "Quran 94:6", religion: "Islam", category: "other" },
  { id: "o2", text: "Truth is high, but higher still is truthful living.", source: "Guru Granth Sahib", religion: "Sikh", category: "other" },
  { id: "o3", text: "Peace comes from within. Do not seek it without.", source: "Buddha", religion: "Buddhist", category: "other" },
  { id: "o4", text: "Hatred does not cease by hatred, but only by love.", source: "Dhammapada", religion: "Buddhist", category: "other" },
];

const motivation: Verse[] = [
  { id: "m1", text: "Arise, awake, and stop not till the goal is reached.", source: "Swami Vivekananda", religion: "Motivation", category: "motivation" },
  { id: "m2", text: "The best way to find yourself is to lose yourself in the service of others.", source: "Mahatma Gandhi", religion: "Motivation", category: "motivation" },
  { id: "m3", text: "You must be the change you wish to see in the world.", source: "Mahatma Gandhi", religion: "Motivation", category: "motivation" },
  { id: "m4", text: "Faith is taking the first step even when you don't see the whole staircase.", source: "Martin Luther King Jr.", religion: "Motivation", category: "motivation" },
];

const all = [...geeta, ...ramayana, ...christian, ...other, ...motivation];

export const MODES = [
  { key: "random", label: "Random", icon: "shuffle" },
  { key: "geeta", label: "Geeta", icon: "book" },
  { key: "ramayana", label: "Ramayana", icon: "feather" },
  { key: "motivation", label: "Motivation", icon: "zap" },
  { key: "christian", label: "Christian", icon: "cross" },
  { key: "other", label: "Other", icon: "globe" },
];

export function versesForMode(mode: string): Verse[] {
  switch (mode) {
    case "geeta": return geeta;
    case "ramayana": return ramayana;
    case "motivation": return motivation;
    case "christian": return christian;
    case "other": return other;
    default: return all;
  }
}

export function randomVerse(mode: string): Verse {
  const list = versesForMode(mode);
  return list[Math.floor(Math.random() * list.length)];
}

export const RELIGION_COLORS: Record<string, string> = {
  Hindu: "#FF9933",
  Christian: "#4A90D9",
  Islam: "#2E8B57",
  Sikh: "#FFD700",
  Buddhist: "#DAA520",
  Motivation: "#9B59B6",
};