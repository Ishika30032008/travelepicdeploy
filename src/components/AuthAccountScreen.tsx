import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowLeft, Camera, Check, Lock, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';
import type { Gender, UserProfile, UserVaultData } from '../types';
import { AVATAR_PRESETS, accountExists, loadUserVault, saveUserVault } from '../utils/cryptoStorage';
import { BrandLogo } from './BrandLogo';
import { WorldMapBg } from './Artwork';

interface AuthAccountScreenProps {
  mode: 'auth' | 'edit';
  initialProfile?: UserProfile;
  onAuthenticated: (vault: UserVaultData, password: string) => void;
  onUpdateProfile?: (profile: UserProfile) => Promise<void>;
  onCancelEdit?: () => void;
}

export function renderAvatarNode(avatarUrl: string, name: string, sizeClass = 'w-14 h-14 text-2xl') {
  const preset = AVATAR_PRESETS.find((p) => p.id === avatarUrl);
  if (avatarUrl && avatarUrl.startsWith('data:')) {
    return (
      <img
        src={avatarUrl}
        alt={`${name || 'Traveler'} profile picture`}
        className={`${sizeClass} rounded-full object-cover border-2 border-white shadow-md`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center border-2 border-white shadow-md`}
      style={{ backgroundColor: preset?.bg || '#bae6fd' }}
      aria-label={`${name || 'Traveler'} avatar`}
    >
      <span role="img" aria-hidden="true">
        {preset?.emoji || '🧭'}
      </span>
    </div>
  );
}

export function AuthAccountScreen({
  mode,
  initialProfile,
  onAuthenticated,
  onUpdateProfile,
  onCancelEdit,
}: AuthAccountScreenProps) {
  const [authTab, setAuthTab] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState(initialProfile?.name || '');
  const [age, setAge] = useState(initialProfile?.age ? String(initialProfile.age) : '');
  const [gender, setGender] = useState<Gender>(initialProfile?.gender || 'female');
  const [email, setEmail] = useState(initialProfile?.email || '');
  const [password, setPassword] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatarUrl || AVATAR_PRESETS[0].id);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [busy, setBusy] = useState(false);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError('Please pick an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedNotice(false);

    if (mode === 'edit' && onUpdateProfile) {
      const parsedAge = Number(age);
      if (!name.trim()) return setError('Please enter your name.');
      if (!parsedAge || parsedAge < 1 || parsedAge > 120) return setError('Please enter a valid age.');
      setBusy(true);
      try {
        await onUpdateProfile({
          name: name.trim(),
          age: parsedAge,
          gender,
          email: email.trim().toLowerCase(),
          avatarUrl,
          createdAt: initialProfile?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        setSavedNotice(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not update profile.');
      } finally {
        setBusy(false);
      }
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return setError('Please enter a valid email address.');
    }
    if (password.length < 4) {
      return setError('Password must be at least 4 characters to protect your private vault.');
    }

    setBusy(true);
    try {
      if (authTab === 'signin') {
        const vault = await loadUserVault(cleanEmail, password);
        onAuthenticated(vault, password);
      } else {
        if (!name.trim()) {
          setBusy(false);
          return setError('Please enter your name.');
        }
        const parsedAge = Number(age);
        if (!parsedAge || parsedAge < 1 || parsedAge > 120) {
          setBusy(false);
          return setError('Please enter a valid age.');
        }
        const exists = await accountExists(cleanEmail);
        if (exists) {
          setBusy(false);
          return setError('An account with this email already exists. Switch to Sign In to unlock your trips.');
        }
        const now = new Date().toISOString();
        const profile: UserProfile = {
          name: name.trim(),
          age: parsedAge,
          gender,
          email: cleanEmail,
          avatarUrl,
          createdAt: now,
          updatedAt: now,
        };
        const vault: UserVaultData = { profile, trips: [] };
        await saveUserVault(cleanEmail, password, vault);
        onAuthenticated(vault, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8 overflow-y-auto">
      <WorldMapBg />

      <div className="w-full max-w-xl anim-fade-up">
        <div className="flex items-center justify-between mb-5 px-1">
          <BrandLogo size="md" showTagline />
          {mode === 'edit' && onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-sky-900 font-bold text-sm shadow-sm border border-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
        </div>

        {/* Transparent bubble-like glassmorphic card */}
        <div className="glass-bubble rounded-[2.25rem] p-6 sm:p-8 relative overflow-hidden">
          {/* Decorative floating soap bubbles */}
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/40 blur-sm pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-cyan-200/40 blur-sm pointer-events-none" />

          {mode === 'auth' ? (
            <div className="flex items-center gap-2 bg-white/55 p-1.5 rounded-full mb-6 border border-white/80">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setError('');
                }}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                  authTab === 'signup'
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-md'
                    : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signin');
                  setError('');
                }}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                  authTab === 'signin'
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md'
                    : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <Lock className="w-4 h-4" />
                Sign In
              </button>
            </div>
          ) : (
            <div className="mb-6">
              <h1 className="text-2xl font-extrabold text-sky-950 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Account Settings
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Update your traveler profile. Changes are encrypted privately inside your vault.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            {(mode === 'edit' || authTab === 'signup') && (
              <>
                {/* Profile Picture Picker */}
                <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/55 rounded-2xl p-4 border border-white/80">
                  <div className="relative">
                    {renderAvatarNode(avatarUrl, name, 'w-20 h-20 text-3xl')}
                    <label
                      htmlFor="profile-pic-input"
                      className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center shadow-md cursor-pointer border-2 border-white"
                      title="Upload photo"
                    >
                      <Camera className="w-4 h-4" />
                      <span className="visually-hidden">Upload profile picture</span>
                    </label>
                    <input
                      id="profile-pic-input"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800 mb-2">
                      Profile Picture or Avatar
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                      {AVATAR_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setAvatarUrl(preset.id)}
                          aria-label={`Choose ${preset.label} avatar`}
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-lg transition cursor-pointer ${
                            avatarUrl === preset.id
                              ? 'ring-3 ring-sky-600 scale-110 shadow-md'
                              : 'opacity-80 hover:opacity-100 hover:scale-105'
                          }`}
                          style={{ backgroundColor: preset.bg }}
                        >
                          {preset.emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="acc-name" className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="acc-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Maya Sharma"
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-white text-slate-900 placeholder:text-slate-400 shadow-inner focus:bg-white transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="acc-age" className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                      Age
                    </label>
                    <input
                      id="acc-age"
                      type="number"
                      min={1}
                      max={120}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="24"
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-white text-slate-900 placeholder:text-slate-400 shadow-inner focus:bg-white transition"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
                    Gender
                  </span>
                  <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Gender">
                    {(
                      [
                        { id: 'female', label: 'Female' },
                        { id: 'male', label: 'Male' },
                        { id: 'third', label: 'Third Gender' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={gender === opt.id}
                        onClick={() => setGender(opt.id)}
                        className={`py-2.5 px-2 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                          gender === opt.id
                            ? 'bg-sky-600 text-white border-sky-600 shadow-md'
                            : 'bg-white/75 text-slate-700 border-white hover:bg-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="acc-email" className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="acc-email"
                type="email"
                autoComplete="email"
                required
                disabled={mode === 'edit'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="traveler@example.com"
                className="w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-white text-slate-900 placeholder:text-slate-400 shadow-inner focus:bg-white disabled:opacity-65 transition"
              />
            </div>

            {mode === 'auth' && (
              <div>
                <label htmlFor="acc-password" className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                  Private Vault Password
                </label>
                <span id="pwd-note" className="block text-[11px] text-slate-600 mb-1">
                  Encrypts your trips privately so no other user can ever see them.
                </span>
                <input
                  id="acc-password"
                  type="password"
                  autoComplete={authTab === 'signin' ? 'current-password' : 'new-password'}
                  aria-describedby="pwd-note"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter at least 4 characters"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-white text-slate-900 placeholder:text-slate-400 shadow-inner focus:bg-white transition"
                />
              </div>
            )}

            {error && (
              <div role="alert" className="px-4 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
                {error}
              </div>
            )}

            {savedNotice && (
              <div role="status" className="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold inline-flex items-center gap-2 w-full">
                <Check className="w-4 h-4" />
                Account settings saved and re-encrypted!
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 via-teal-500 to-indigo-600 hover:brightness-105 text-white font-extrabold text-base shadow-lg transition cursor-pointer disabled:opacity-60"
            >
              {busy
                ? 'Securing your vault…'
                : mode === 'edit'
                ? 'Save Profile Changes'
                : authTab === 'signup'
                ? 'Create My Private Account →'
                : 'Unlock My Trips →'}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] font-semibold text-sky-900/75">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Protected with per-user AES-256-GCM encryption stored privately in your browser.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
