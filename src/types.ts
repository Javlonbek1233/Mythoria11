export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  level: number;
  experience: number;
  gold: number;
  createdAt: any;
  lastActive: any;
}

export type ItemType = 'weapon' | 'potion' | 'scroll' | 'artifact';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface InventoryItem {
  id: string;
  userId: string;
  itemId: string;
  name: string;
  type: ItemType;
  rarity: Rarity;
  description: string;
  stats?: Record<string, number>;
  acquiredAt: any;
}

export type QuestStatus = 'available' | 'active' | 'completed' | 'failed';

export interface Quest {
  id: string;
  title: string;
  description: string;
  status: QuestStatus;
  progress: number;
  rewardGold: number;
  rewardExp: number;
  requirements?: {
    level?: number;
    items?: string[];
  };
}

export interface LoreEntry {
  id: string;
  title: string;
  content: string;
  category: 'kingdom' | 'creature' | 'history' | 'magic';
  unlocked: boolean;
  imagePrompt?: string;
}

export interface Spell {
  id: string;
  name: string;
  description: string;
  manaCost: number;
  element: 'fire' | 'water' | 'earth' | 'air' | 'arcane';
  unlocked: boolean;
}

export interface Kingdom {
  id: string;
  name: string;
  description: string;
  ruler: string;
  aesthetic: string;
  coordinates: [number, number, number]; // 3D pos
}

export interface GameState {
  user: UserProfile | null;
  inventory: InventoryItem[];
  quests: Quest[];
  lore: LoreEntry[];
  spells: Spell[];
  loading: boolean;
}
