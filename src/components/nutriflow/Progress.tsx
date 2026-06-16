import React, { useState } from 'react';
import { CALORIE_TREND, DAYS, HABITS, BADGES } from '@/data/nutriflow';
import ProgressRing from './ProgressRing';
import { TrendingDown, Minus, Plus } from 'lucide-react';

interface Props {
  habitValues: Record<string, number>;
  setHabit: (id: string, v: number) => void;
  weights: number[];
  addWeight: (w: number) => void;
}

const LineChart: React.FC<{ data: number[]; color: string }> = ({ data, color }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const w = 300, h = 100;
  const pts = data.map((d, i) => [(i / Math.max(1, data.length - 1)) * w, h - ((d - min) / range) * (h - 16) - 8]);
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${path} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: 110 }}>
      <defs><linearGradient id={`g-${color}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.25" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={area} fill={`url(#g-${color})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#fff" stroke={color} strokeWidth="2.5" />)}
    </svg>
  );
};

const Progress: React.FC<Props> = ({ habitValues, setHabit, weights, addWeight }) => {
  const [w, setW] = useState('');
  const diff = weights.length > 1 ? (weights[weights.length - 1] - weights[0]).toFixed(1) : '0';
  const labels = weights.map((_, i) => DAYS[i % 7]);

  return (
    <div className="px-5 pt-6 pb-4">
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Your Progress</h1>
      <p className="mb-5 text-slate-400">You're doing beautifully 🌟</p>

      <div className="mb-4 rounded-[24px] bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Weight Trend</h3>
          <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${Number(diff) <= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-500'}`}>
            <TrendingDown size={14} /> {diff}kg
          </span>
        </div>
        <LineChart data={weights} color="#22C55E" />
        <div className="mt-1 flex justify-between text-xs text-slate-400">{labels.map((d, i) => <span key={i}>{d}</span>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); const n = parseFloat(w); if (n > 0) { addWeight(n); setW(''); } }} className="mt-4 flex gap-2">
          <input type="number" step="0.1" value={w} onChange={(e) => setW(e.target.value)} placeholder="Log today's weight (kg)" className="flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-slate-700 outline-none focus:border-emerald-400" />
          <button type="submit" className="rounded-xl bg-emerald-500 px-4 font-semibold text-white">Add</button>
        </form>
      </div>

      <div className="mb-4 rounded-[24px] bg-white p-5 shadow-sm">
        <h3 className="mb-2 font-bold text-slate-800">Calorie Intake</h3>
        <LineChart data={CALORIE_TREND} color="#38BDF8" />
        <div className="mt-1 flex justify-between text-xs text-slate-400">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
      </div>

      <h2 className="mb-3 mt-6 text-lg font-bold text-slate-900">Daily Habits</h2>
      <div className="mb-5 grid grid-cols-2 gap-4">
        {HABITS.map((h) => {
          const val = habitValues[h.id] ?? 0;
          return (
            <div key={h.id} className="flex flex-col items-center rounded-[22px] bg-white p-4 shadow-sm">
              <ProgressRing value={val} max={h.goal} size={92} stroke={9} color={h.color} track="#F1F5F9">
                <span className="text-xl">{h.emoji}</span>
              </ProgressRing>
              <div className="mt-2 text-sm font-semibold text-slate-700">{h.label}</div>
              <div className="text-xs text-slate-400">{val}/{h.goal} {h.unit}</div>
              <div className="mt-2 flex items-center gap-3">
                <button onClick={() => setHabit(h.id, Math.max(0, val - (h.id === 'protein' ? 10 : 1)))} className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Minus size={14} /></button>
                <button onClick={() => setHabit(h.id, val + (h.id === 'protein' ? 10 : 1))} className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: h.color }}><Plus size={14} /></button>
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="mb-3 mt-6 text-lg font-bold text-slate-900">Achievements</h2>
      <div className="grid grid-cols-3 gap-3">
        {BADGES.map((b) => (
          <div key={b.id} className={`flex flex-col items-center rounded-2xl p-4 text-center ${b.earned ? 'bg-gradient-to-b from-amber-50 to-white shadow-sm' : 'bg-slate-50 opacity-50'}`}>
            <span className="text-3xl">{b.emoji}</span>
            <span className="mt-1 text-[11px] font-semibold text-slate-600">{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Progress;
