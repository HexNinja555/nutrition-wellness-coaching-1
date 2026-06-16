import React, { useState } from 'react';
import { GROCERY } from '@/data/nutriflow';
import { Check, Plus, X, ShoppingCart } from 'lucide-react';

const Grocery: React.FC = () => {
  const init: { aisle: string; name: string; done: boolean }[] = [];
  GROCERY.forEach((g) => g.items.forEach((i) => init.push({ aisle: g.aisle, name: i, done: false })));
  const [items, setItems] = useState(init);
  const [adding, setAdding] = useState('');

  const toggle = (idx: number) => setItems((s) => s.map((it, i) => i === idx ? { ...it, done: !it.done } : it));
  const remove = (idx: number) => setItems((s) => s.filter((_, i) => i !== idx));
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!adding.trim()) return; setItems((s) => [...s, { aisle: 'Custom', name: adding, done: false }]); setAdding(''); };

  const aisles = Array.from(new Set(items.map((i) => i.aisle)));
  const doneCount = items.filter((i) => i.done).length;

  return (
    <div className="px-5 pt-6 pb-4">
      <div className="mb-4 flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-slate-900">Grocery List</h1><p className="text-slate-400">From this week's plan.</p></div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500"><ShoppingCart size={22} /></div>
      </div>

      <div className="mb-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-5 py-3 text-white">
        <div className="flex justify-between text-sm font-medium"><span>{doneCount} of {items.length} collected</span><span>{Math.round((doneCount / items.length) * 100) || 0}%</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/25"><div className="h-full rounded-full bg-white transition-all" style={{ width: `${(doneCount / items.length) * 100}%` }} /></div>
      </div>

      <form onSubmit={add} className="mb-5 flex gap-2">
        <input value={adding} onChange={(e) => setAdding(e.target.value)} placeholder="Add custom item…" className="flex-1 rounded-2xl bg-white px-4 py-3 text-slate-700 shadow-sm outline-none placeholder:text-slate-400" />
        <button type="submit" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white"><Plus size={20} /></button>
      </form>

      {aisles.map((aisle) => (
        <div key={aisle} className="mb-5">
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-400">{aisle}</h3>
          <div className="space-y-2">
            {items.map((it, idx) => it.aisle !== aisle ? null : (
              <div key={idx} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
                <button onClick={() => toggle(idx)} className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all ${it.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-200'}`}>
                  {it.done && <Check size={16} />}
                </button>
                <span className={`flex-1 ${it.done ? 'text-slate-300 line-through' : 'text-slate-700'}`}>{it.name}</span>
                <button onClick={() => remove(idx)} className="text-slate-300 hover:text-rose-400"><X size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Grocery;
