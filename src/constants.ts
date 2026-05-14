import { Kingdom, Spell, LoreEntry, Quest } from './types';

export const KINGDOMS: Kingdom[] = [
  {
    id: 'celestia',
    name: 'Kingdom of Celestia',
    description: 'A city built on floating marble islands connected by crystal bridges. The Ivory Towers reach for heaven.',
    ruler: 'Queen Seraphina',
    aesthetic: 'Ivory, Gold, Light',
    coordinates: [0, 5, 0]
  },
  {
    id: 'obsidus',
    name: 'Obsidus Vane',
    description: 'A fortress carved into a volcanic mountain range. Rivers of lava flow through its iron gates.',
    ruler: 'Warlord Ignis',
    aesthetic: 'Black, Red, Fire',
    coordinates: [10, -2, 5]
  },
  {
    id: 'lunaris',
    name: 'The Lunaris Glade',
    description: 'A bioluminescent forest where the moon never sets. Ancient trees whisper secrets of the old world.',
    ruler: 'The Emerald Matriarch',
    aesthetic: 'Teal, Deep Purple, Silver',
    coordinates: [-8, 0, -5]
  }
];

export const INITIAL_SPELLS: Spell[] = [
  {
    id: 'fireball',
    name: 'Ignis Flare',
    description: 'Conjures a concentrated sphere of elemental fire.',
    manaCost: 20,
    element: 'fire',
    unlocked: true
  },
  {
    id: 'shield',
    name: 'Aegis of Light',
    description: 'Creates a shimmering barrier of arcane energy.',
    manaCost: 15,
    element: 'arcane',
    unlocked: true
  }
];

export const INITIAL_LORE: LoreEntry[] = [
  {
    id: 'the-shattering',
    title: 'The Great Shattering',
    content: 'Long ago, the world was unified under a single crystal sun. When it shattered, the continents floated apart...',
    category: 'history',
    unlocked: true
  },
  {
    id: 'dragon-kin',
    title: 'Kin of the Drake',
    content: "Dragons aren't just beasts; they are the ancient guardians of the ley lines that hold Mythoria together.",
    category: 'creature',
    unlocked: false
  }
];

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'tutorial-1',
    title: 'Awakening',
    description: 'Speak with the Elder at the Celestial Gate to begin your journey.',
    status: 'available',
    progress: 0,
    rewardGold: 100,
    rewardExp: 50
  }
];
