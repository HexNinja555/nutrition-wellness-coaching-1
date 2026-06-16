import React, { useState } from 'react';
import { GOALS, DIETS } from '@/data/nutriflow';
import { Profile as P } from './Onboarding';
import { useAuth } from '@/contexts/AuthContext';
import { Bell, Download, Target, Salad, ChevronRight, Mail, Check, LogIn, LogOut } from 'lucide-react';

const ProfilePage: React.FC<{ profile: P | null; onReset: () => void; onAuth: () => void }> = ({ profile, onReset, onAuth }) => {
  const { user, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sms, setSms] = useState(true);
  const [sent, setSent] = useState(false);
  const goal = GOALS.find((g) => g.id === profile?.goal);
  const diet = DIETS.find((d) => d.id === profile?.diet);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await fetch('https://famous.ai/api/crm/6a31b21ee81278c950066f30/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone: phone || undefined, sms_opt_in: sms, source: 'newsletter', tags: ['nutriflow', 'newsletter'] }),
      });
    } catch {}
    setSent(true);
  };

  const Row = ({ icon, label, value, onClick }: any) => (
    <button onClick={onClick} className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">{icon}</div>
      <div className="flex-1 text-left"><div className="font-medium text-slate-700">{label}</div>{value && <div className="text-sm text-slate-400">{value}</div>}</div>
      <ChevronRight size={18} className="text-slate-300" />
    </button>
  );

  return (
    <div className="px-5 pt-6 pb-4">
      <div className="mb-6 flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-sky-400 text-3xl font-bold text-white shadow-lg">N</div>
        <h1 className="mt-3 text-xl font-bold text-slate-900">{user ? 'Your Profile' : 'Welcome!'}</h1>
        <p className="text-sm text-slate-400">{user ? user.email : `${goal?.label} · ${diet?.label}`}</p>
      </div>

      {user ? (
        <div className="mb-4 flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <Check size={16} /> Your data syncs across all your devices.
        </div>
      ) : (
        <button onClick={onAuth} className="mb-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-3.5 font-bold text-white shadow-lg shadow-emerald-200 active:scale-95 transition-transform">
          <LogIn size={18} /> Sign in to save your progress
        </button>
      )}

      <div className="space-y-3">
        <Row icon={<Target size={18} />} label="Your goal" value={goal?.label} onClick={onReset} />
        <Row icon={<Salad size={18} />} label="Dietary preference" value={diet?.label} onClick={onReset} />
        <Row icon={<Bell size={18} />} label="Notifications" value="Reminders on" />
        <Row icon={<Download size={18} />} label="Export my data" value="CSV" />
      </div>

      <div className="mt-6 rounded-[24px] bg-gradient-to-br from-sky-50 to-emerald-50 p-5">
        <div className="mb-2 flex items-center gap-2 font-bold text-slate-800"><Mail size={18} className="text-emerald-500" /> Weekly wellness tips</div>
        {sent ? (
          <div className="flex items-center gap-2 py-3 text-emerald-600"><Check size={18} /> You're subscribed! 🌿</div>
        ) : (
          <form onSubmit={subscribe} className="space-y-2">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-700 outline-none focus:border-emerald-400" />
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number (optional)" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-700 outline-none focus:border-emerald-400" />
            <label className="flex items-start gap-2 text-xs text-slate-500">
              <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="mt-0.5 accent-emerald-500" />
              <span>Text me updates. Msg &amp; data rates may apply. Reply STOP to unsubscribe.</span>
            </label>
            <button type="submit" className="w-full rounded-xl bg-emerald-500 py-3 font-bold text-white active:scale-95 transition-transform">Subscribe</button>
          </form>
        )}
      </div>

      <button onClick={onReset} className="mt-6 w-full rounded-2xl border border-slate-200 py-3 font-medium text-slate-500">Restart onboarding</button>

      {user && (
        <button onClick={signOut} className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-100 bg-rose-50 py-3 font-medium text-rose-500">
          <LogOut size={18} /> Sign out
        </button>
      )}
    </div>
  );
};

export default ProfilePage;
