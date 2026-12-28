import { useCallback, useEffect, useState } from 'react';
import type { AppScreen, PlannerStep, Trip, UserProfile, UserVaultData } from './types';
import { saveUserVault } from './utils/cryptoStorage';
import { AuthAccountScreen } from './components/AuthAccountScreen';
import { Homepage } from './components/Homepage';
import { IntroSplash } from './components/IntroSplash';
import { PlanTripWizard } from './components/PlanTripWizard';
import { RightSidebar } from './components/RightSidebar';
import { SavedTripsScreen } from './components/SavedTripsScreen';

const INTRO_SESSION_KEY = 'travelepic_intro_seen_v1';

export function App() {
  const [screen, setScreen] = useState<AppScreen>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) ? 'auth' : 'intro';
    } catch {
      return 'intro';
    }
  });

  // Active decrypted user session (held strictly in memory, wiped on Sign Out)
  const [vault, setVault] = useState<UserVaultData | null>(null);
  const [sessionPassword, setSessionPassword] = useState<string>('');

  // Navigation helpers
  const [summaryTripId, setSummaryTripId] = useState<string | null>(null);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [plannerInitialStep, setPlannerInitialStep] = useState<PlannerStep | undefined>(undefined);
  const [announcement, setAnnouncement] = useState('');

  // Update document title dynamically per SPA view
  useEffect(() => {
    const titles: Record<AppScreen, string> = {
      intro: 'Welcome | TRAVELEPIC',
      auth: 'Sign In or Create Account | TRAVELEPIC',
      home: 'Home Dashboard | TRAVELEPIC',
      account: 'Account Settings | TRAVELEPIC',
      'saved-trips': 'My Saved Trips | TRAVELEPIC',
      planner: 'Plan Your Trip | TRAVELEPIC',
    };
    document.title = titles[screen];
  }, [screen]);

  const announce = useCallback((msg: string) => {
    setAnnouncement(msg);
    window.setTimeout(() => setAnnouncement(''), 3500);
  }, []);

  const persistVault = useCallback(
    async (next: UserVaultData, pwd?: string) => {
      const secret = pwd ?? sessionPassword;
      setVault(next);
      if (secret) {
        await saveUserVault(next.profile.email, secret, next);
      }
    },
    [sessionPassword]
  );

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setScreen('auth');
  }, []);

  const handleAuthenticated = (loadedVault: UserVaultData, pwd: string) => {
    setVault(loadedVault);
    setSessionPassword(pwd);
    setScreen('home');
    announce(`Welcome aboard, ${loadedVault.profile.name}.`);
  };

  const handleSignOut = () => {
    setVault(null);
    setSessionPassword('');
    setEditingTrip(null);
    setSummaryTripId(null);
    setScreen('auth');
    announce('You have signed out safely.');
  };

  const handleUpdateProfile = async (profile: UserProfile) => {
    if (!vault) return;
    await persistVault({ ...vault, profile });
    announce('Account profile updated and encrypted.');
  };

  const handleSaveTrip = async (trip: Trip) => {
    if (!vault) return;
    const exists = vault.trips.some((t) => t.id === trip.id);
    const nextTrips = exists
      ? vault.trips.map((t) => (t.id === trip.id ? trip : t))
      : [...vault.trips, trip];
    await persistVault({ ...vault, trips: nextTrips });
    announce(`Trip "${trip.title}" saved privately.`);
  };

  const handleDeleteTrip = async (tripId: string) => {
    if (!vault) return;
    const nextTrips = vault.trips.filter((t) => t.id !== tripId);
    await persistVault({ ...vault, trips: nextTrips });
    announce('Trip deleted.');
  };

  const handleTogglePlaceBooked = async (tripId: string, placeId: string) => {
    if (!vault) return;
    const nextTrips = vault.trips.map((t) =>
      t.id !== tripId
        ? t
        : {
            ...t,
            places: t.places.map((p) => (p.id === placeId ? { ...p, booked: !p.booked } : p)),
            updatedAt: new Date().toISOString(),
          }
    );
    await persistVault({ ...vault, trips: nextTrips });
  };

  const handleToggleCompleteTrip = async (tripId: string) => {
    if (!vault) return;
    const nextTrips = vault.trips.map((t) =>
      t.id !== tripId
        ? t
        : {
            ...t,
            completed: !t.completed,
            struckOut: !t.completed ? t.struckOut : false,
            updatedAt: new Date().toISOString(),
          }
    );
    await persistVault({ ...vault, trips: nextTrips });
  };

  const handleToggleStrikeTrip = async (tripId: string) => {
    if (!vault) return;
    const nextTrips = vault.trips.map((t) =>
      t.id !== tripId
        ? t
        : {
            ...t,
            struckOut: !t.struckOut,
            updatedAt: new Date().toISOString(),
          }
    );
    await persistVault({ ...vault, trips: nextTrips });
  };

  const startNewTrip = () => {
    setEditingTrip(null);
    setPlannerInitialStep('intro-planes');
    setScreen('planner');
  };

  const editExistingTrip = (trip: Trip, step: PlannerStep) => {
    setEditingTrip(trip);
    setPlannerInitialStep(step);
    setScreen('planner');
  };

  const openTripSummary = (tripId: string) => {
    setSummaryTripId(tripId);
    setScreen('saved-trips');
  };

  // --- Screen routing ---
  let content: React.ReactNode = null;

  if (screen === 'intro') {
    content = <IntroSplash onComplete={handleIntroComplete} />;
  } else if (screen === 'auth' || !vault) {
    content = <AuthAccountScreen mode="auth" onAuthenticated={handleAuthenticated} />;
  } else if (screen === 'planner') {
    content = (
      <PlanTripWizard
        profile={vault.profile}
        existingTripCount={vault.trips.length}
        editingTrip={editingTrip}
        initialStep={plannerInitialStep}
        onSaveFinalTrip={handleSaveTrip}
        onCancel={() => {
          setEditingTrip(null);
          setScreen('home');
        }}
      />
    );
  } else if (screen === 'account') {
    content = (
      <div className="flex min-h-screen w-full">
        <div className="flex-1 min-w-0">
          <AuthAccountScreen
            mode="edit"
            initialProfile={vault.profile}
            onAuthenticated={handleAuthenticated}
            onUpdateProfile={handleUpdateProfile}
            onCancelEdit={() => setScreen('home')}
          />
        </div>
        <RightSidebar
          profile={vault.profile}
          currentScreen={screen}
          tripCount={vault.trips.length}
          onNavigate={setScreen}
          onSignOut={handleSignOut}
        />
      </div>
    );
  } else if (screen === 'saved-trips') {
    content = (
      <div className="flex min-h-screen w-full">
        <SavedTripsScreen
          trips={vault.trips}
          initialSelectedTripId={summaryTripId}
          onClearInitialSelected={() => setSummaryTripId(null)}
          onPlanOneMore={startNewTrip}
          onEditTrip={editExistingTrip}
          onDeleteTrip={handleDeleteTrip}
          onToggleComplete={handleToggleCompleteTrip}
          onToggleStrike={handleToggleStrikeTrip}
        />
        <RightSidebar
          profile={vault.profile}
          currentScreen={screen}
          tripCount={vault.trips.length}
          onNavigate={setScreen}
          onSignOut={handleSignOut}
        />
      </div>
    );
  } else {
    content = (
      <div className="flex min-h-screen w-full">
        <Homepage
          profile={vault.profile}
          trips={vault.trips}
          onPlanNewTrip={startNewTrip}
          onOpenTripSummary={openTripSummary}
          onTogglePlaceBooked={handleTogglePlaceBooked}
          onToggleStrikeTrip={handleToggleStrikeTrip}
          onToggleCompleteTrip={handleToggleCompleteTrip}
        />
        <RightSidebar
          profile={vault.profile}
          currentScreen={screen}
          tripCount={vault.trips.length}
          onNavigate={setScreen}
          onSignOut={handleSignOut}
        />
      </div>
    );
  }

  return (
    <>
      {content}
      {/* Centralized polite screen-reader live region */}
      <div role="status" aria-live="polite" className="visually-hidden">
        {announcement}
      </div>
    </>
  );
}

export default App;
