import React, { useState, useCallback } from 'react';
import Onboarding from './nutriflow/Onboarding';
import Dashboard from './nutriflow/Dashboard';
import MealPlan from './nutriflow/MealPlan';
import Recipes from './nutriflow/Recipes';
import Coach from './nutriflow/Coach';
import Grocery from './nutriflow/Grocery';
import ProgressPage from './nutriflow/Progress';
import ProfilePage from './nutriflow/Profile';
import MealSheet from './nutriflow/MealSheet';
import BottomNav from './nutriflow/BottomNav';
import AuthModal from './nutriflow/AuthModal';
import { Meal, TODAY_MEALS } from '@/data/nutriflow';
import { ShoppingCart, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const AppLayout: React.FC = () => {
  const { user, loading, profile, logged, saveProfile, resetProfile, toggleLog, logMeal, habitValues, setHabit, weights, addWeight } = useAuth();
  const [tab, setTab] = useState('home');
  const [sheet, setSheet] = useState<Meal | null>(null);
  const [toast, setToast] = useState('');
  const [authOpen, setAuthOpen] = useState(false);

  const showToast = useCallback((m: string) => { setToast(m); setTimeout(() => setToast(''), 2200); }, []);

  const handleToggle = (id: string) => {
    const m = TODAY_MEALS.find((x) => x.id === id)!;
    if (!logged[id]) showToast('Meal logged! 🎉');
    toggleLog(m);
  };
  const handleLogMeal = (m: Meal) => { logMeal(m); showToast('Added to your day! 🎉'); };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-100 to-sky-100">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-emerald-100 via-slate-100 to-sky-100 py-0 sm:py-8">
      <div className="relative mx-auto flex h-screen w-full max-w-md flex-col overflow-hidden bg-[#F8FAFC] shadow-2xl sm:h-[860px] sm:rounded-[44px] sm:ring-8 sm:ring-white">
        {!profile ? (
          <div className="h-full overflow-y-auto">
            <Onboarding onDone={(p) => { saveProfile(p); setTab('home'); }} />
          </div>
        ) : (
          <>
            {(tab === 'home' || tab === 'plan' || tab === 'recipes' || tab === 'progress') && (
              <div className="absolute right-4 top-6 z-20 flex gap-2">
                <button onClick={() => setTab('grocery')} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-600 shadow backdrop-blur"><ShoppingCart size={18} /></button>
                <button onClick={() => setTab('profile')} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-600 shadow backdrop-blur"><User size={18} /></button>
              </div>
            )}

            {!user && tab === 'home' && (
              <button onClick={() => setAuthOpen(true)} className="absolute left-4 top-6 z-20 rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow">Sign in to save</button>
            )}

            <div className={`flex-1 overflow-y-auto ${tab === 'coach' ? '' : 'pb-24'}`}>
              {tab === 'home' && <Dashboard profile={profile} logged={logged} onLog={handleToggle} onOpenMeal={setSheet} goCoach={() => setTab('coach')} />}
              {tab === 'plan' && <MealPlan onOpenMeal={setSheet} />}
              {tab === 'recipes' && <Recipes onOpenMeal={setSheet} />}
              {tab === 'coach' && <Coach profile={profile} />}
              {tab === 'progress' && <ProgressPage habitValues={habitValues} setHabit={setHabit} weights={weights} addWeight={addWeight} />}
              {tab === 'grocery' && <Grocery />}
              {tab === 'profile' && <ProfilePage profile={profile} onReset={resetProfile} onAuth={() => setAuthOpen(true)} />}
            </div>

            <BottomNav tab={tab} setTab={setTab} />
            <MealSheet meal={sheet} onClose={() => setSheet(null)} onLog={handleLogMeal} />

            {toast && (
              <div className="absolute left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-white shadow-xl animate-[slideUp_.3s_ease]">{toast}</div>
            )}
          </>
        )}

        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      </div>
    </div>
  );
};

export default AppLayout;
