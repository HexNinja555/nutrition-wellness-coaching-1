import React, { useState, useEffect } from 'react';
import { GOALS, DIETS, ACTIVITY, COOKING, IMG } from '@/data/nutriflow';
import { ChevronLeft } from 'lucide-react';

export interface Profile { goal: string; diet: string; activity: string; cooking: string; }

const Onboarding: React.FC<{ onDone: (p: Profile) => void }> = ({ onDone }) => {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('healthier');
  const [diet, setDiet] = useState('none');
  const [activity, setActivity] = useState('Moderately active');
  const [cooking, setCooking] = useState('Home cook');
  const [prog, setProg] = useState(0);

  useEffect(() => {
    if (step === 4) {
      setProg(0);
      const t = setInterval(() => setProg((p) => {
        if (p >= 100) { clearInterval(t); setTimeout(() => onDone({ goal, diet, activity, cooking }), 500); return 100; }
        return p + 4;
      }), 70);
      return () => clearInterval(t);
    }
  }, [step]);

  const Pill = ({ active, onClick, children }: any) => (
    <button onClick={onClick}
      className={`w-full text-left rounded-3xl border-2 p-4 transition-all ${active ? 'border-emerald-400 bg-emerald-50 shadow-md scale-[1.01]' : 'border-slate-100 bg-white hover:border-emerald-200'}`}>
      {children}
    </button>
  );

  return (
    <div className="min-h-full flex flex-col bg-gradient-to-b from-emerald-50 via-white to-sky-50 px-6 pt-8 pb-10">
      {step > 0 && step < 4 && (
        <button onClick={() => setStep(step - 1)} className="mb-2 -ml-2 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-white">
          <ChevronLeft size={22} />
        </button>
      )}

      {step < 4 && (
        <div className="mb-6 flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i <= step ? 'bg-emerald-400' : 'bg-slate-200'}`} />
          ))}
        </div>
      )}

      {step === 0 && (
        <div className="flex-1">
          <div className="mb-1 text-sm font-medium text-emerald-500">Welcome to NutriFlow</div>
          <h1 className="mb-1 text-3xl font-bold text-slate-900">What's your goal?</h1>
          <p className="mb-6 text-slate-500">We'll tailor everything to it.</p>
          <div className="space-y-3">
            {GOALS.map((g) => (
              <Pill key={g.id} active={goal === g.id} onClick={() => setGoal(g.id)}>
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{g.emoji}</span>
                  <div><div className="font-semibold text-slate-800">{g.label}</div><div className="text-sm text-slate-400">{g.desc}</div></div>
                </div>
              </Pill>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="flex-1">
          <h1 className="mb-1 text-3xl font-bold text-slate-900">Any food preferences?</h1>
          <p className="mb-6 text-slate-500">Pick what fits your lifestyle.</p>
          <div className="grid grid-cols-2 gap-3">
            {DIETS.map((d) => (
              <Pill key={d.id} active={diet === d.id} onClick={() => setDiet(d.id)}>
                <div className="flex flex-col items-center gap-2 py-3"><span className="text-3xl">{d.emoji}</span><span className="font-semibold text-slate-700">{d.label}</span></div>
              </Pill>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1">
          <h1 className="mb-1 text-3xl font-bold text-slate-900">Your lifestyle</h1>
          <p className="mb-6 text-slate-500">How active are you?</p>
          <div className="space-y-3">
            {ACTIVITY.map((a) => (
              <Pill key={a} active={activity === a} onClick={() => setActivity(a)}><span className="font-semibold text-slate-700">{a}</span></Pill>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1">
          <h1 className="mb-1 text-3xl font-bold text-slate-900">Cooking skill</h1>
          <p className="mb-6 text-slate-500">We'll match recipes to your level.</p>
          <div className="space-y-3">
            {COOKING.map((c) => (
              <Pill key={c} active={cooking === c} onClick={() => setCooking(c)}><span className="font-semibold text-slate-700">{c}</span></Pill>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="relative mb-8 h-44 w-44">
            <img src={IMG.food[prog % 17 < 9 ? prog % 9 : (prog % 9) + 8]} alt="" className="h-full w-full rounded-full object-cover shadow-xl ring-8 ring-white" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1 text-sm font-bold text-white shadow-lg">{prog}%</div>
          </div>
          <h1 className="mb-2 text-2xl font-bold text-slate-900">Building your plan…</h1>
          <p className="mb-6 max-w-xs text-slate-500">Crafting meals, macros & coaching just for you.</p>
          <div className="h-2 w-64 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all" style={{ width: `${prog}%` }} />
          </div>
        </div>
      )}

      {step < 4 && (
        <button onClick={() => setStep(step + 1)}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-4 text-lg font-bold text-white shadow-lg shadow-emerald-200 active:scale-95 transition-transform">
          {step === 3 ? 'Generate my plan' : 'Continue'}
        </button>
      )}
    </div>
  );
};

export default Onboarding;
