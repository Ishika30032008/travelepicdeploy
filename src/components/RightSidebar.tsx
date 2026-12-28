import { LogOut, Luggage, Menu, Settings, X } from 'lucide-react';
import { useState } from 'react';
import type { AppScreen, UserProfile } from '../types';
import { renderAvatarNode } from './AuthAccountScreen';

interface RightSidebarProps {
  profile: UserProfile;
  currentScreen: AppScreen;
  tripCount: number;
  onNavigate: (screen: AppScreen) => void;
  onSignOut: () => void;
}

export function RightSidebar({
  profile,
  currentScreen,
  tripCount,
  onNavigate,
  onSignOut,
}: RightSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{
    id: AppScreen | 'signout';
    label: string;
    subtitle: string;
    icon: typeof Settings;
    accent: string;
  }> = [
    {
      id: 'account',
      label: 'Account settings',
      subtitle: 'Edit profile & photo',
      icon: Settings,
      accent: 'from-sky-500 to-cyan-500',
    },
    {
      id: 'saved-trips',
      label: 'My saved trips',
      subtitle: `${tripCount} ${tripCount === 1 ? 'bag' : 'bags'} packed`,
      icon: Luggage,
      accent: 'from-teal-500 to-emerald-500',
    },
    {
      id: 'signout',
      label: 'Sign out',
      subtitle: 'Lock private vault',
      icon: LogOut,
      accent: 'from-rose-500 to-pink-500',
    },
  ];

  const handleAction = (id: AppScreen | 'signout') => {
    setMobileOpen(false);
    if (id === 'signout') {
      onSignOut();
    } else {
      onNavigate(id);
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full p-5">
      {/* Traveler header */}
      <button
        type="button"
        onClick={() => {
          setMobileOpen(false);
          onNavigate('home');
        }}
        className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white border border-white shadow-sm text-left transition cursor-pointer mb-6"
      >
        {renderAvatarNode(profile.avatarUrl, profile.name, 'w-12 h-12 text-xl')}
        <div className="min-w-0">
          <div className="font-extrabold text-sky-950 truncate">{profile.name}</div>
          <div className="text-xs font-semibold text-sky-700 truncate">Dashboard Home</div>
        </div>
      </button>

      <nav aria-label="Right sidebar menu" className="space-y-3 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleAction(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`w-full flex items-center gap-3.5 p-3.5 rounded-2xl border transition text-left cursor-pointer ${
                active
                  ? `bg-gradient-to-r ${item.accent} text-white border-transparent shadow-lg scale-[1.01]`
                  : 'bg-white/75 hover:bg-white text-slate-800 border-white/90 shadow-sm'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  active ? 'bg-white/25 text-white' : `bg-gradient-to-br ${item.accent} text-white shadow-sm`
                }`}
              >
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-extrabold text-sm leading-tight">{item.label}</div>
                <div className={`text-[11px] mt-0.5 ${active ? 'text-white/85' : 'text-slate-500'}`}>
                  {item.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-5 border-t border-sky-200/70">
        <div className="rounded-2xl bg-gradient-to-br from-sky-100/90 to-teal-100/80 p-3.5 text-xs text-sky-900 border border-white">
          <div className="font-extrabold mb-0.5">🔒 Encrypted Vault</div>
          <p className="text-[11px] text-sky-800/80 leading-relaxed">
            Every trip is saved strictly for <strong>{profile.name}</strong> and hidden from all other users.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu sidebar"
        className="lg:hidden fixed top-4 right-4 z-40 w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-md shadow-lg border border-white flex items-center justify-center text-sky-900 cursor-pointer"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Desktop persistent right sidebar */}
      <aside
        aria-label="Account and trip navigation"
        className="hidden lg:flex lg:flex-col lg:w-72 shrink-0 bg-white/60 backdrop-blur-xl border-l border-white/80 shadow-[-12px_0_40px_rgba(14,116,144,0.08)] sticky top-0 h-screen"
      >
        {sidebarContent}
      </aside>

      {/* Mobile slide-in right drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[84vw] h-full bg-gradient-to-b from-sky-50 to-cyan-50 shadow-2xl border-l border-white">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-slate-700 flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
