import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Map as MapIcon, 
  BookOpen, 
  Zap, 
  Backpack, 
  Scroll as ScrollIcon,
  Shield,
  Coins,
  Star,
  LogOut,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useGameState } from './hooks/useGameState';
import { KingdomMap } from './components/KingdomMap';
import { Button } from './components/Button';
import { Kingdom, LoreEntry, Quest, Spell } from './types';
import { generateStoryTurn } from './services/aiService';
import ReactMarkdown from 'react-markdown';

export default function App() {
  const { user, inventory, quests, lore, spells, loading, login, logout } = useGameState();
  const [activeTab, setActiveTab] = useState<'map' | 'lore' | 'quests' | 'spells' | 'inventory'>('map');
  const [selectedKingdom, setSelectedKingdom] = useState<Kingdom | null>(null);
  const [storyText, setStoryText] = useState<string>('');
  const [isNarrating, setIsNarrating] = useState(false);

  const handleEnterKingdom = async (kingdom: Kingdom) => {
    setSelectedKingdom(kingdom);
    setIsNarrating(true);
    const story = await generateStoryTurn(
      `The player has entered ${kingdom.name}, a place described as ${kingdom.description}.`,
      "Enters the gates and looks around."
    );
    setStoryText(story || '');
    setIsNarrating(false);
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-fantasy-gold font-serif text-2xl tracking-widest"
        >
          MYTHORIA IS AWAKENING...
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center max-w-2xl px-6"
        >
          <h1 className="text-7xl font-serif text-fantasy-gold mb-4 glow-text-gold tracking-tight">MYTHORIA</h1>
          <p className="text-slate-300 font-light text-lg mb-8 leading-relaxed">
            A realm of forgotten magic and ancient kingdoms awaits. 
            Forge your legacy in a world where every choice echoes through eternity.
          </p>
          <Button onClick={login} className="px-12 py-4">Begin Your Legend</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-fantasy-obsidian text-[#E0D7C1] font-serif p-6 flex flex-col space-y-4 overflow-hidden">
      {/* Header Navigation */}
      <header className="flex justify-between items-center bg-[#15171C] border border-fantasy-border rounded-xl px-6 py-3 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-fantasy-gold to-[#8B4513] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <span className="text-white font-bold">M</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-widest uppercase text-fantasy-gold glow-text-gold">Mythoria</h1>
            <p className="text-[10px] uppercase tracking-widest opacity-60">The Eternal Realms</p>
          </div>
        </div>
        <div className="flex gap-8 items-center">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase opacity-60">Gold Reserve</span>
            <div className="flex items-center gap-2 text-fantasy-gold font-mono">
              <Coins size={14} />
              <span>{user.gold}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase opacity-60">Spirit Level</span>
            <span className="text-lg font-bold text-fantasy-gold">LVL {user.level}</span>
          </div>
          <div className="group relative">
            <button onClick={logout} className="w-12 h-12 border-2 border-fantasy-border rounded-lg overflow-hidden bg-[#1A1C23] hover:border-fantasy-gold transition-colors flex items-center justify-center">
              <LogOut size={20} className="text-slate-500 group-hover:text-red-400" />
            </button>
            <div className="absolute -bottom-8 right-0 text-[10px] uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Leave Realm</div>
          </div>
        </div>
      </header>

      {/* Main Bento Grid */}
      <main className="flex-1 grid grid-cols-12 grid-rows-6 gap-4 overflow-hidden">
        
        {/* World Map - Main Centerpiece */}
        <section className="col-span-8 row-span-4 bento-card relative">
          <div className="absolute top-6 left-6 z-10 pointer-events-none">
            <h3 className="text-xs uppercase tracking-widest text-fantasy-gold mb-1">Explore Territory</h3>
            <h2 className="text-3xl font-bold glow-text-gold">The World of Mythoria</h2>
          </div>
          <KingdomMap onKingdomSelect={handleEnterKingdom} />
        </section>

        {/* Character & Stats */}
        <section className="col-span-4 row-span-3 bento-card p-5 flex flex-col shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full border-2 border-fantasy-gold bg-gradient-to-br from-[#1A1C3C] to-black flex items-center justify-center">
              <Shield size={32} className="text-fantasy-gold" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{user.displayName}</h3>
              <p className="text-xs text-fantasy-gold italic uppercase tracking-wider">Level {user.level} Voyager</p>
            </div>
          </div>
          <div className="space-y-4 flex-1">
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-60 uppercase tracking-widest">Experience</span>
                <span className="font-mono text-fantasy-gold">{user.experience} / 1000</span>
              </div>
              <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(user.experience / 1000) * 100}%` }}
                  className="h-full bg-fantasy-gold shadow-[0_0_8px_#D4AF37]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-60 uppercase tracking-widest">Mana Pool</span>
                <span className="font-mono text-fantasy-mana text-[10px]">REGENERATING</span>
              </div>
              <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-white/5">
                <div className="w-3/4 h-full bg-fantasy-mana shadow-[0_0_8px_#4A90E2]"></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-black/30 p-3 rounded-lg border border-white/5">
                <span className="text-[10px] uppercase opacity-40 block mb-1">Knowledge Unlocked</span>
                <span className="text-lg font-mono text-fantasy-gold">{lore.filter(l => l.unlocked).length}</span>
              </div>
              <div className="bg-black/30 p-3 rounded-lg border border-white/5">
                <span className="text-[10px] uppercase opacity-40 block mb-1">Spells Known</span>
                <span className="text-lg font-mono text-fantasy-mana">{spells.length}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Active Quests */}
        <section className="col-span-4 row-span-3 bento-card p-5 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs uppercase tracking-widest text-fantasy-gold">Journal of Legends</h3>
            <button onClick={() => setActiveTab('quests')} className="text-[10px] uppercase opacity-40 hover:opacity-100 transition-opacity">View All</button>
          </div>
          <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1">
            {quests.map(quest => (
              <div key={quest.id} className="p-3 bg-black/40 border-l-2 border-fantasy-gold rounded-r-lg group hover:bg-black/60 transition-colors">
                <p className="text-sm font-bold text-slate-100">{quest.title}</p>
                <p className="text-[10px] opacity-60 mt-1 line-clamp-2">{quest.description}</p>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-[8px] text-fantasy-gold uppercase tracking-[0.2em]">{quest.status}</span>
                  <div className="w-12 h-1 bg-black rounded-full overflow-hidden">
                    <div className="w-1/4 h-full bg-fantasy-gold"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inventory */}
        <section className="col-span-6 row-span-2 bento-card p-5 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs uppercase tracking-widest text-fantasy-gold">Treasure Vault</h3>
            <span className="text-[10px] opacity-40 uppercase tracking-widest">{inventory.length} / 40 Slots</span>
          </div>
          <div className="grid grid-cols-8 gap-3 flex-1 overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square bg-black/40 border border-fantasy-border rounded-lg hover:border-fantasy-gold transition-all flex items-center justify-center p-2 group cursor-pointer">
                {inventory[i] ? (
                  <div className={cn(
                    "w-full h-full rounded shadow-inner",
                    inventory[i].rarity === 'legendary' ? "bg-gradient-to-tr from-fantasy-gold/40 to-transparent" : "bg-white/5"
                  )} />
                ) : (
                  <div className="w-full h-full bg-white/5 rounded group-hover:bg-white/10" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Spell Quick-Bar */}
        <section className="col-span-2 row-span-2 bg-gradient-to-b from-[#15171C] to-fantasy-obsidian border border-fantasy-gold/40 rounded-2xl flex flex-col items-center justify-center p-4 shadow-2xl relative overflow-hidden group">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-12 h-12 bg-fantasy-gold rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.6)] cursor-pointer"
          >
            <Zap size={24} className="text-black" />
          </motion.div>
          <span className="text-[10px] font-bold mt-3 text-fantasy-gold uppercase tracking-widest">{spells[0]?.name || "No Spell"}</span>
          <div className="mt-2 text-[8px] opacity-40 uppercase tracking-tighter">Primary Arcanum • Key: Q</div>
          
          {/* Decorative background pulse */}
          <div className="absolute inset-0 bg-fantasy-gold/5 animate-pulse pointer-events-none" />
        </section>

      </main>

      {/* Narrative Dialogue Overlay */}
      <AnimatePresence>
        {selectedKingdom && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <div className="max-w-2xl w-full bento-card p-8 border-fantasy-gold/40 shadow-[0_0_50px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-fantasy-gold glow-text-gold">{selectedKingdom.name}</h2>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mt-1">Entering Neutral Territory • Ruler: {selectedKingdom.ruler}</p>
                </div>
                <button onClick={() => setSelectedKingdom(null)} className="text-slate-500 hover:text-white transition-colors">
                  <LogOut size={20} />
                </button>
              </div>

              <div className="min-h-[150px] font-light leading-relaxed text-[#E0D7C1] text-lg bg-black/20 p-6 rounded-xl border border-white/5">
                {isNarrating ? (
                  <div className="flex items-center gap-3 text-fantasy-gold italic">
                    <Sparkles className="animate-spin" size={18} />
                    <span>The threads of fate are weaving...</span>
                  </div>
                ) : (
                  <ReactMarkdown>{storyText}</ReactMarkdown>
                )}
              </div>

              <div className="mt-8 flex gap-4">
                <Button onClick={() => handleEnterKingdom(selectedKingdom)} className="flex-1 py-4">Commence Interaction</Button>
                <Button variant="ghost" onClick={() => setSelectedKingdom(null)} className="px-8 capitalize">Withdraw</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Footer Status */}
      <footer className="h-10 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] px-4 bg-black/40 rounded-lg border border-white/5">
        <div className="flex gap-6 opacity-60">
          <span>Realm Version: 1.04-AST</span>
          <span className="text-[#2ECC71] flex items-center gap-1">
            <div className="w-1 h-1 bg-[#2ECC71] rounded-full animate-pulse" />
            Ethereal Connection: Online
          </span>
          <span className="hidden md:inline">Sync Latency: 24MS</span>
        </div>
        <div className="flex gap-6">
          <span className="text-fantasy-gold hidden lg:inline">Aethelgard Peaks are currently under heavy snow</span>
          <span className="opacity-40">{new Date().toLocaleTimeString()}</span>
        </div>
      </footer>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 px-4 py-3 rounded-lg transition-all relative group",
        active ? "bg-fantasy-gold/10 text-fantasy-gold" : "text-slate-400 hover:text-white hover:bg-white/5"
      )}
    >
      {icon}
      <span className="hidden lg:block text-sm font-medium">{label}</span>
      {active && (
        <motion.div 
          layoutId="active-nav"
          className="absolute left-0 w-1 h-6 bg-fantasy-gold rounded-r-full"
        />
      )}
    </button>
  );
}
