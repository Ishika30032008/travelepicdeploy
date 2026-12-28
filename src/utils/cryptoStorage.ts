import type { UserVaultData } from '../types';

const INDEX_KEY = 'travelepic_user_index_v1';
const VAULT_PREFIX = 'travelepic_vault_v1_';

interface EncryptedPayload {
  v: 1;
  salt: string; // base64
  iv: string; // base64
  data: string; // base64 ciphertext
  emailHash: string;
}

interface UserIndexEntry {
  emailHash: string;
  hintName: string;
  createdAt: string;
}

const enc = new TextEncoder();
const dec = new TextDecoder();

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function fromBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function hashEmail(email: string): Promise<string> {
  const normalized = email.trim().toLowerCase();
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(`travelepic::${normalized}`));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 32);
}

async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: 120000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function getIndex(): UserIndexEntry[] {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    return raw ? (JSON.parse(raw) as UserIndexEntry[]) : [];
  } catch {
    return [];
  }
}

function saveIndex(entries: UserIndexEntry[]) {
  localStorage.setItem(INDEX_KEY, JSON.stringify(entries));
}

export async function accountExists(email: string): Promise<boolean> {
  const emailHash = await hashEmail(email);
  return Boolean(localStorage.getItem(`${VAULT_PREFIX}${emailHash}`));
}

export function getAccountCount(): number {
  return getIndex().length;
}

export async function saveUserVault(
  email: string,
  password: string,
  vault: UserVaultData
): Promise<string> {
  const emailHash = await hashEmail(email);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt);
  const plaintext = enc.encode(JSON.stringify(vault));
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);

  const payload: EncryptedPayload = {
    v: 1,
    salt: toBase64(salt),
    iv: toBase64(iv),
    data: toBase64(new Uint8Array(ciphertext)),
    emailHash,
  };

  localStorage.setItem(`${VAULT_PREFIX}${emailHash}`, JSON.stringify(payload));

  const index = getIndex();
  if (!index.some((e) => e.emailHash === emailHash)) {
    index.push({
      emailHash,
      hintName: vault.profile.name.trim().split(' ')[0] || 'Traveler',
      createdAt: vault.profile.createdAt,
    });
    saveIndex(index);
  }
  return emailHash;
}

export async function loadUserVault(
  email: string,
  password: string
): Promise<UserVaultData> {
  const emailHash = await hashEmail(email);
  const raw = localStorage.getItem(`${VAULT_PREFIX}${emailHash}`);
  if (!raw) {
    throw new Error('No account found for that email address.');
  }
  const payload = JSON.parse(raw) as EncryptedPayload;
  const salt = fromBase64(payload.salt);
  const iv = fromBase64(payload.iv);
  const data = fromBase64(payload.data);
  const key = await deriveKey(password, salt);

  try {
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv as BufferSource },
      key,
      data as BufferSource
    );
    return JSON.parse(dec.decode(decrypted)) as UserVaultData;
  } catch {
    throw new Error('Incorrect password. Your encrypted vault could not be unlocked.');
  }
}

export const AVATAR_PRESETS: { id: string; label: string; bg: string; emoji: string }[] = [
  { id: 'preset:compass', label: 'Explorer', bg: '#bae6fd', emoji: '🧭' },
  { id: 'preset:globe', label: 'Globetrotter', bg: '#bbf7d0', emoji: '🌍' },
  { id: 'preset:camera', label: 'Photographer', bg: '#fde68a', emoji: '📸' },
  { id: 'preset:plane', label: 'Aviator', bg: '#ddd6fe', emoji: '✈️' },
  { id: 'preset:mountain', label: 'Hiker', bg: '#fed7aa', emoji: '⛰️' },
  { id: 'preset:beach', label: 'Island Hopper', bg: '#fbcfe8', emoji: '🏖️' },
];

export const BAG_PALETTES: { color: string; accent: string; name: string }[] = [
  { color: '#ef4444', accent: '#fecaca', name: 'Crimson' },
  { color: '#0ea5e9', accent: '#bae6fd', name: 'Sky' },
  { color: '#10b981', accent: '#a7f3d0', name: 'Emerald' },
  { color: '#8b5cf6', accent: '#ddd6fe', name: 'Violet' },
  { color: '#f59e0b', accent: '#fde68a', name: 'Amber' },
  { color: '#ec4899', accent: '#fbcfe8', name: 'Rose' },
  { color: '#14b8a6', accent: '#99f6e4', name: 'Teal' },
  { color: '#6366f1', accent: '#c7d2fe', name: 'Indigo' },
  { color: '#f97316', accent: '#fed7aa', name: 'Coral' },
];
