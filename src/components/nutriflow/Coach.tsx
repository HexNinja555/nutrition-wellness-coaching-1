import React, { useState, useRef, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Send, Sparkles } from 'lucide-react';
import { Profile } from './Onboarding';

interface Msg { role: 'user' | 'assistant'; content: string; }

const SUGGESTIONS = [
  'What should I eat for more energy?',
  'Help me hit my protein goal',
  'A quick healthy dinner idea?',
  'How can I cut sugar cravings?',
];

const Coach: React.FC<{ profile: Profile | null }> = ({ profile }) => {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'assistant', content: "Hi! I'm your NutriFlow coach 🌿 I'm here to make eating well feel easy and joyful. What can I help with today?" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const next = [...msgs, { role: 'user' as const, content: text }];
    setMsgs(next); setInput(''); setLoading(true);
    try {
      const { data } = await supabase.functions.invoke('nutri-coach', {
        body: { messages: next.map((m) => ({ role: m.role, content: m.content })), profile },
      });
      setMsgs([...next, { role: 'assistant', content: data?.reply || "Let's keep it colorful and balanced today! 🥗" }]);
    } catch {
      setMsgs([...next, { role: 'assistant', content: "Try a balanced plate: lean protein, veggies, and whole grains. You've got this! 💚" }]);
    }
    setLoading(false);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-5 py-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-400 text-white"><Sparkles size={20} /></div>
        <div><div className="font-bold text-slate-900">NutriFlow Coach</div><div className="text-xs text-emerald-500">Always here for you</div></div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-emerald-50/40 to-white px-4 py-5">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-3xl px-4 py-3 text-[15px] leading-snug ${m.role === 'user' ? 'rounded-br-md bg-emerald-500 text-white' : 'rounded-bl-md bg-white text-slate-700 shadow-sm'}`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start"><div className="rounded-3xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
            <div className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-emerald-300" style={{ animationDelay: `${i * 0.15}s` }} />)}</div>
          </div></div>
        )}
        <div ref={endRef} />
      </div>

      {msgs.length <= 1 && (
        <div className="flex flex-wrap gap-2 px-4 pb-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => send(s)} className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium text-emerald-600">{s}</button>
          ))}
        </div>
      )}

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-slate-100 bg-white px-4 py-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask your coach…"
          className="flex-1 rounded-full bg-slate-100 px-4 py-3 text-slate-700 outline-none placeholder:text-slate-400" />
        <button type="submit" className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white active:scale-90 transition-transform"><Send size={18} /></button>
      </form>
    </div>
  );
};

export default Coach;
