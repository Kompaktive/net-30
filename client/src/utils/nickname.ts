const adjectives = [
  "Bold",
  "Calm",
  "Deep",
  "Fast",
  "Glad",
  "Grim",
  "High",
  "Kind",
  "Large",
  "Mild",
  "Odd",
  "Pale",
  "Pure",
  "Rare",
  "Rich",
  "Safe",
  "Soft",
  "Tall",
  "Warm",
  "Wild",
];
const nouns = [
  "Boy",
  "Girl",
  "Sea",
  "Soul",
  "Face",
  "Heart",
  "Gem",
  "Moon",
  "Tree",
  "Life",
  "Wind",
  "Lake",
  "Fire",
  "Guest",
  "Introvert",
  "Extrovert",
  "Ambivert",
];

export const generateRandomNickname = (): string => {
  const randomPickedAdjective =
    adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomPickedNoun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${randomPickedAdjective} ${randomPickedNoun}`;
};
