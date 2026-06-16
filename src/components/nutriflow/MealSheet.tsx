import React, { useState } from 'react';
import { Meal } from '@/data/nutriflow';
import { X, Clock, Flame } from 'lucide-react';

interface Props { meal: Meal | null; onClose: () => void; onLog: (m: Meal) => void; }

const MealSheet: React.FC<Props> = ({ meal, onClose, onLog }) => {
  const [portion, setPortion] = useState(1);
  if (!meal) return null;
  const r = meal as any;
  const k = Math.round(meal.kcal * portion);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div onClick={(e) => e.stopPropagation()} className="relative max-h-[90%] w-full max-w-md overflow-y-auto rounded-t-[32px] bg-white animate-[slideUp_.3s_ease]">
        <div className="relative h-56 w-full">
          <img src={meal.img} alt={meal.name} className="h-full w-full object-cover" />
          <button onClick={onClose} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow"><X size={18} /></button>
        </div>
        <div className="p-6">
          <div className="mb-1 text-sm font-semibold uppercase tracking-wide text-emerald-500">{meal.type}</div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900">{meal.name}</h2>
          <div className="mb-5 flex gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1"><Flame size={15} className="text-orange-400" />{k} kcal</span>
            {r.mins && <span className="flex items-center gap-1"><Clock size={15} className="text-sky-400" />{r.mins} min</span>}
            {r.difficulty && <span className="rounded-full bg-emerald-50 px-2 text-emerald-600">{r.difficulty}</span>}
          </div>

          <div className="mb-5 grid grid-cols-3 gap-3">
            {[['Protein', meal.macro.p, '#22C55E'], ['Carbs', meal.macro.c, '#38BDF8'], ['Fats', meal.macro.f, '#FB923C']].map(([l, v, c]: any) => (
              <div key={l} className="rounded-2xl bg-slate-50 p-3 text-center">
                <div className="text-lg font-bold" style={{ color: c }}>{Math.round(v * portion)}g</div>
                <div className="text-xs text-slate-400">{l}</div>
              </div>
            ))}
          </div>

          <div className="mb-5">
            <div className="mb-2 flex justify-between text-sm font-medium text-slate-600"><span>Portion</span><span>{portion.toFixed(1)}x</span></div>
            <input type="range" min={0.5} max={2} step={0.5} value={portion} onChange={(e) => setPortion(+e.target.value)} className="w-full accent-emerald-500" />
          </div>

          {r.ingredients && (
            <div className="mb-5">
              <h3 className="mb-2 font-bold text-slate-800">Ingredients</h3>
              <div className="flex flex-wrap gap-2">{r.ingredients.map((i: string) => <span key={i} className="rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-700">{i}</span>)}</div>
            </div>
          )}
          {r.steps && (
            <div className="mb-5">
              <h3 className="mb-2 font-bold text-slate-800">Instructions</h3>
              <ol className="space-y-2">{r.steps.map((s: string, i: number) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">{i + 1}</span>{s}</li>
              ))}</ol>
            </div>
          )}

          <button onClick={() => { onLog({ ...meal, kcal: k }); onClose(); }} className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-4 font-bold text-white shadow-lg shadow-emerald-200 active:scale-95 transition-transform">
            Log this meal
          </button>
        </div>
      </div>
    </div>
  );
};

export default MealSheet;
