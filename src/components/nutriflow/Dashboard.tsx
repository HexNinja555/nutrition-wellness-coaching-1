import React from 'react';
import ProgressRing from './ProgressRing';
import { TODAY_MEALS, Meal } from '@/data/nutriflow';
import { Sparkles, Plus, Check } from 'lucide-react';
import { Profile } from './Onboarding';

interface Props {
  profile: Profile | null;
  logged: Record<string, boolean>;
  onLog: (id: string) => void;
  onOpenMeal: (m: Meal) => void;
  goCoach: () => void;
}

const goalName: Record<string, string> = { lose: 'lose weight', muscle: 'gain muscle', maintain: 'maintain', healthier: 'eat healthier', energy: 'feel energized' };

const MacroBar = ({ label, val, max, color }: any) => (
  <div className="flex-1">
    <div className="mb-1 flex justify-between text-xs font-medium text-slate-500"><span>{label}</span><span>{val}/{max}g</span></div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(100, (val / max) * 100)}%`, background: color }} />
    </div>
  </div>
);

const Dashboard: React.FC<Props> = ({ profile, logged, onLog, onOpenMeal, goCoach }) => {
  const consumed = TODAY_MEALS.filter((m) => logged[m.id]);
  const kcal = consumed.reduce((s, m) => s + m.kcal, 0);
  const p = consumed.reduce((s, m) => s + m.macro.p, 0);
  const c = consumed.reduce((s, m) => s + m.macro.c, 0);
  const f = consumed.reduce((s, m) => s + m.macro.f, 0);
  const target = 2000;

  return (
    <div className="px-5 pt-6 pb-4">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Good morning 🌿</p>
          <h1 className="text-2xl font-bold text-slate-900">Today's Nutrition</h1>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-400 font-bold text-white shadow">N</div>
      </div>

      {/* Calorie ring card */}
      <div className="mb-4 rounded-[28px] bg-gradient-to-br from-emerald-500 to-emerald-400 p-6 text-white shadow-xl shadow-emerald-200">
        <div className="flex items-center gap-5">
          <ProgressRing value={kcal} max={target} size={130} stroke={13} color="#ffffff" track="rgba(255,255,255,0.25)">
            <div className="text-3xl font-bold">{kcal}</div>
            <div className="text-xs text-emerald-50">of {target} kcal</div>
          </ProgressRing>
          <div className="flex-1">
            <div className="mb-2 text-sm text-emerald-50">{target - kcal > 0 ? `${target - kcal} kcal left` : 'Goal reached! 🎉'}</div>
            <div className="space-y-2.5">
              <div className="flex justify-between text-sm"><span>Protein</span><span className="font-semibold">{p}g</span></div>
              <div className="flex justify-between text-sm"><span>Carbs</span><span className="font-semibold">{c}g</span></div>
              <div className="flex justify-between text-sm"><span>Fats</span><span className="font-semibold">{f}g</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Macro breakdown */}
      <div className="mb-5 flex gap-4 rounded-[24px] bg-white p-5 shadow-sm">
        <MacroBar label="Protein" val={p} max={120} color="#22C55E" />
        <MacroBar label="Carbs" val={c} max={220} color="#38BDF8" />
        <MacroBar label="Fats" val={f} max={70} color="#FB923C" />
      </div>

      <h2 className="mb-3 text-lg font-bold text-slate-900">Today's Meals</h2>
      <div className="space-y-3">
        {TODAY_MEALS.map((m) => (
          <div key={m.id} className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-sm">
            <button onClick={() => onOpenMeal(m)} className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
              <img src={m.img} alt={m.name} className="h-full w-full object-cover" />
            </button>
            <button onClick={() => onOpenMeal(m)} className="flex-1 text-left">
              <div className="text-xs font-medium uppercase tracking-wide text-emerald-500">{m.type} · {m.time}</div>
              <div className="font-semibold text-slate-800">{m.name}</div>
              <div className="text-sm text-slate-400">{m.kcal} kcal · {m.macro.p}g protein</div>
            </button>
            <button onClick={() => onLog(m.id)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all active:scale-90 ${logged[m.id] ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-500'}`}>
              {logged[m.id] ? <Check size={20} /> : <Plus size={20} />}
            </button>
          </div>
        ))}
      </div>

      {/* AI insight */}
      <button onClick={goCoach} className="mt-5 w-full rounded-[24px] bg-gradient-to-br from-sky-400 to-sky-300 p-5 text-left text-white shadow-lg shadow-sky-100 active:scale-[0.99] transition-transform">
        <div className="mb-1 flex items-center gap-2 text-sm font-semibold"><Sparkles size={16} /> AI Insight</div>
        <p className="text-[15px] leading-snug">
          {p < 60 ? "You're a little low on protein today — try adding Greek yogurt or tofu 🍶" : "Great balance today! Keep hydrating to support your goal to "} 
          {p >= 60 && <span className="font-semibold">{goalName[profile?.goal || 'healthier']}</span>}.
        </p>
        <span className="mt-2 inline-block text-sm font-semibold underline">Ask your coach →</span>
      </button>
    </div>
  );
};

export default Dashboard;
