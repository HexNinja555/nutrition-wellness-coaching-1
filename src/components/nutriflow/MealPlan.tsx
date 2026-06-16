import React, { useState } from 'react';
import { DAYS, RECIPES, Meal } from '@/data/nutriflow';
import { ChevronRight } from 'lucide-react';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'];

const MealPlan: React.FC<{ onOpenMeal: (m: Meal) => void }> = ({ onOpenMeal }) => {
  const [day, setDay] = useState(0);
  const meals = MEAL_TYPES.map((t, i) => {
    const r = RECIPES[(day * 3 + i) % RECIPES.length];
    return { ...r, type: t };
  });
  const total = meals.reduce((s, m) => s + m.kcal, 0);

  return (
    <div className="px-5 pt-6 pb-4">
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Weekly Plan</h1>
      <p className="mb-4 text-slate-400">AI-balanced meals, every day.</p>

      <div className="-mx-5 mb-5 flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar">
        {DAYS.map((d, i) => (
          <button key={d} onClick={() => setDay(i)}
            className={`flex h-[72px] w-14 shrink-0 flex-col items-center justify-center rounded-2xl transition-all ${i === day ? 'bg-gradient-to-b from-emerald-500 to-emerald-400 text-white shadow-lg shadow-emerald-200 scale-105' : 'bg-white text-slate-500'}`}>
            <span className="text-xs font-medium">{d}</span>
            <span className="text-lg font-bold">{12 + i}</span>
          </button>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between rounded-2xl bg-emerald-50 px-5 py-3">
        <span className="font-medium text-emerald-700">{DAYS[day]} total</span>
        <span className="font-bold text-emerald-600">{total} kcal</span>
      </div>

      <div className="space-y-4">
        {meals.map((m) => (
          <button key={m.type} onClick={() => onOpenMeal(m)} className="block w-full overflow-hidden rounded-[24px] bg-white text-left shadow-sm active:scale-[0.99] transition-transform">
            <div className="relative h-40 w-full">
              <img src={m.img} alt={m.name} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-emerald-600">{m.type}</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-4">
              <div>
                <div className="font-semibold text-slate-800">{m.name}</div>
                <div className="text-sm text-slate-400">{m.kcal} kcal · {m.macro.p}P / {m.macro.c}C / {m.macro.f}F</div>
              </div>
              <ChevronRight className="text-slate-300" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MealPlan;
