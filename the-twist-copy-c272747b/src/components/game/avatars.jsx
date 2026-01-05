export const avatars = [
  { id: "spy1", emoji: "🕵️", name: "Classic Spy", unlockLevel: 1 },
  { id: "detective", emoji: "🔍", name: "Detective", unlockLevel: 1 },
  { id: "ninja", emoji: "🥷", name: "Ninja", unlockLevel: 1 },
  { id: "alien", emoji: "👽", name: "Alien", unlockLevel: 2 },
  { id: "robot", emoji: "🤖", name: "Robot", unlockLevel: 3 },
  { id: "ghost", emoji: "👻", name: "Ghost", unlockLevel: 4 },
  { id: "wizard", emoji: "🧙", name: "Wizard", unlockLevel: 5 },
  { id: "vampire", emoji: "🧛", name: "Vampire", unlockLevel: 6 },
  { id: "pirate", emoji: "🏴‍☠️", name: "Pirate", unlockLevel: 7 },
  { id: "astronaut", emoji: "👨‍🚀", name: "Astronaut", unlockLevel: 8 },
  { id: "superhero", emoji: "🦸", name: "Superhero", unlockLevel: 9 },
  { id: "crown", emoji: "👑", name: "Royal", unlockLevel: 10 },
  { id: "dragon", emoji: "🐉", name: "Dragon", unlockLevel: 12 },
  { id: "unicorn", emoji: "🦄", name: "Unicorn", unlockLevel: 15 },
  { id: "phoenix", emoji: "🔥", name: "Phoenix", unlockLevel: 20 }
];

export const getAvailableAvatars = (level = 1) => {
  return avatars.filter(a => a.unlockLevel <= level);
};

export const getAvatarById = (id) => {
  return avatars.find(a => a.id === id) || avatars[0];
};

export const botNames = [
  "ShadowBot", "MysticAI", "CyberSpy", "NightOwl", "PhantomX",
  "StealthBot", "EchoMind", "VoidRunner", "NeonAgent", "DarkPulse",
  "QuantumSpy", "GhostWalker", "ByteHunter", "PixelNinja", "DataShade"
];

export const getRandomBotName = () => {
  return botNames[Math.floor(Math.random() * botNames.length)];
};