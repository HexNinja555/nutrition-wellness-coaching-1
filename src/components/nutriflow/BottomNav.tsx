import React from 'react';
import { Home, CalendarDays, MessageCircle, BarChart3, User, UtensilsCrossed, ShoppingCart } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'plan', label: 'Plan', icon: CalendarDays },
  { id: 'recipes', label: 'Recipes', icon: UtensilsCrossed },
  { id: 'coach', label: 'Coach', icon: MessageCircle },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
];

const BottomNav: React.FC<{ tab: string; setTab: (t: string) => void }> = ({ tab, setTab }) => (
  <div className="absolute inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/90 backdrop-blur-lg">
    <div className="flex items-center justify-around px-2 pb-2 pt-2">
      {TABS.map((t) => {
        const Icon = t.icon;
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => setTab(t.id)} className="flex flex-1 flex-col items-center gap-1 py-1">
            <div className={`flex h-8 w-12 items-center justify-center rounded-full transition-all ${active ? 'bg-emerald-100 text-emerald-600' : 'text-slate-400'}`}><Icon size={20} /></div>
            <span className={`text-[10px] font-medium ${active ? 'text-emerald-600' : 'text-slate-400'}`}>{t.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

export const SecondaryTabs = { ShoppingCart, User };
export default BottomNav;
