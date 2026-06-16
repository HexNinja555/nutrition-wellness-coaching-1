import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { X, Leaf } from 'lucide-react';

const AuthModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'in' | 'up'>('up');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(''); setMsg(''); setBusy(true);
    const fn = mode === 'in' ? signIn : signUp;
    const { error } = await fn(email.trim(), pw);
    setBusy(false);
    if (error) { setErr(error); return; }
    if (mode === 'up') { setMsg('Account created! You can sign in now.'); setMode('in'); setPw(''); return; }
    onClose();
  };

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-5" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl animate-[slideUp_.3s_ease]">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"><X size={20} /></button>
        <div className="mb-4 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-400 text-white"><Leaf size={26} /></div>
          <h2 className="text-2xl font-bold text-slate-900">{mode === 'up' ? 'Create your account' : 'Welcome back'}</h2>
          <p className="text-sm text-slate-400">Save your plan, meals & progress across devices.</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none focus:border-emerald-400" />
          <input type="password" required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password (min 6 chars)"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none focus:border-emerald-400" />
          {err && <p className="text-sm text-rose-500">{err}</p>}
          {msg && <p className="text-sm text-emerald-600">{msg}</p>}
          <button type="submit" disabled={busy}
            className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-3.5 font-bold text-white shadow-lg shadow-emerald-200 active:scale-95 transition-transform disabled:opacity-60">
            {busy ? 'Please wait…' : mode === 'up' ? 'Sign up' : 'Sign in'}
          </button>
        </form>

        <button onClick={() => { setMode(mode === 'up' ? 'in' : 'up'); setErr(''); setMsg(''); }}
          className="mt-4 w-full text-center text-sm text-slate-500">
          {mode === 'up' ? 'Already have an account? ' : "Don't have an account? "}
          <span className="font-semibold text-emerald-600">{mode === 'up' ? 'Sign in' : 'Sign up'}</span>
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
