import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Profile } from '@/components/nutriflow/Onboarding';
import { Meal, HABITS, WEIGHT_TREND } from '@/data/nutriflow';

const TODAY = () => new Date().toISOString().slice(0, 10);

interface Ctx {
  user: any;
  loading: boolean;
  profile: Profile | null;
  logged: Record<string, boolean>;
  habitValues: Record<string, number>;
  weights: number[];
  saveProfile: (p: Profile) => Promise<void>;
  resetProfile: () => void;
  toggleLog: (m: Meal) => void;
  logMeal: (m: Meal) => void;
  setHabit: (id: string, value: number) => void;
  addWeight: (w: number) => void;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<Ctx>({} as Ctx);
export const useAuth = () => useContext(AuthContext);

const defaultHabits = () => HABITS.reduce((a, h) => ({ ...a, [h.id]: h.done }), {} as Record<string, number>);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [logged, setLogged] = useState<Record<string, boolean>>({});
  const [habitValues, setHabitValues] = useState<Record<string, number>>(defaultHabits());
  const [weights, setWeights] = useState<number[]>(WEIGHT_TREND);

  // session listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // load user data when user changes
  const loadData = useCallback(async (uid: string) => {
    const [{ data: prof }, { data: meals }, { data: habits }, { data: w }] = await Promise.all([
      supabase.from('profiles').select('*').eq('user_id', uid).maybeSingle(),
      supabase.from('logged_meals').select('meal_id').eq('user_id', uid).eq('log_day', TODAY()),
      supabase.from('habit_logs').select('habit_id,value').eq('user_id', uid).eq('log_day', TODAY()),
      supabase.from('weight_entries').select('weight,recorded_on').eq('user_id', uid).order('recorded_on', { ascending: true }),
    ]);
    if (prof) setProfile({ goal: prof.goal, diet: prof.diet, activity: prof.activity, cooking: prof.cooking });
    const lm: Record<string, boolean> = {};
    (meals || []).forEach((m: any) => { lm[m.meal_id] = true; });
    setLogged(lm);
    const hv = defaultHabits();
    (habits || []).forEach((h: any) => { hv[h.habit_id] = h.value; });
    setHabitValues(hv);
    if (w && w.length) setWeights(w.map((x: any) => Number(x.weight)));
  }, []);

  useEffect(() => {
    if (user) loadData(user.id);
    else {
      setProfile(null); setLogged({}); setHabitValues(defaultHabits()); setWeights(WEIGHT_TREND);
    }
  }, [user, loadData]);

  const saveProfile = async (p: Profile) => {
    setProfile(p);
    if (user) await supabase.from('profiles').upsert({ user_id: user.id, ...p, updated_at: new Date().toISOString() });
  };

  const resetProfile = () => setProfile(null);

  const toggleLog = (m: Meal) => {
    setLogged((s) => {
      const on = !s[m.id];
      if (user) {
        if (on) supabase.from('logged_meals').insert({ user_id: user.id, meal_id: m.id, name: m.name, kcal: m.kcal, p: m.macro.p, c: m.macro.c, f: m.macro.f, log_day: TODAY() });
        else supabase.from('logged_meals').delete().eq('user_id', user.id).eq('meal_id', m.id).eq('log_day', TODAY());
      }
      return { ...s, [m.id]: on };
    });
  };

  const logMeal = (m: Meal) => {
    setLogged((s) => {
      if (!s[m.id] && user) supabase.from('logged_meals').insert({ user_id: user.id, meal_id: m.id, name: m.name, kcal: m.kcal, p: m.macro.p, c: m.macro.c, f: m.macro.f, log_day: TODAY() });
      return { ...s, [m.id]: true };
    });
  };

  const setHabit = (id: string, value: number) => {
    setHabitValues((s) => ({ ...s, [id]: value }));
    if (user) supabase.from('habit_logs').upsert({ user_id: user.id, habit_id: id, value, log_day: TODAY() });
  };

  const addWeight = (wt: number) => {
    setWeights((s) => [...s.slice(-6), wt]);
    if (user) supabase.from('weight_entries').insert({ user_id: user.id, weight: wt, recorded_on: TODAY() });
  };

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    return { error: error?.message };
  };
  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message };
  };
  const signOut = async () => { await supabase.auth.signOut(); };

  return (
    <AuthContext.Provider value={{ user, loading, profile, logged, habitValues, weights, saveProfile, resetProfile, toggleLog, logMeal, setHabit, addWeight, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
