import React, { useState } from 'react';
import { RECIPES, RECIPE_CATS, Meal } from '@/data/nutriflow';
import { Search, Clock, Flame } from 'lucide-react';

const Recipes: React.FC<{ onOpenMeal: (m: Meal) => void }> = ({ onOpenMeal }) => {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const cats = ['All', ...RECIPE_CATS];
  const list = RECIPES.filter((r) => (cat === 'All' || r.category === cat) && r.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="px-5 pt-6 pb-4">
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Discover Recipes</h1>
      <p className="mb-4 text-slate-400">Handpicked for your goals.</p>

      <div className="mb-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm">
        <Search size={18} className="text-slate-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search recipes…" className="w-full bg-transparent text-slate-700 outline-none placeholder:text-slate-400" />
      </div>

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all ${cat === c ? 'bg-emerald-500 text-white shadow' : 'bg-white text-slate-500'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {list.map((r) => (
          <button key={r.id} onClick={() => onOpenMeal(r)} className="overflow-hidden rounded-[22px] bg-white text-left shadow-sm active:scale-[0.97] transition-transform">
            <div className="relative h-32 w-full">
              <img src={r.img} alt={r.name} className="h-full w-full object-cover" />
              <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-emerald-600">{r.difficulty}</span>
            </div>
            <div className="p-3">
              <div className="truncate font-semibold text-slate-800">{r.name}</div>
              <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Clock size={12} />{r.mins}m</span>
                <span className="flex items-center gap-1"><Flame size={12} />{r.kcal}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="py-10 text-center text-slate-400">No recipes found.</p>}
    </div>
  );
};

export default Recipes;
