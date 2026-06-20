import type { AppState, CallRecord } from '@/types';

const KEY = 'dostt_v1';

function defaults(): AppState {
  return { talkedCardIds: [], history: [], totalCoins: 150 };
}

export function loadState(): AppState {
  if (typeof window === 'undefined') return defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    return { ...defaults(), ...JSON.parse(raw) };
  } catch {
    return defaults();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function fmtSecs(s: number): string {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

export function spawnConfetti(): void {
  const colors = ['#7C3AED','#F59E0B','#10B981','#EF4444','#3B82F6','#EC4899'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = Math.random() * 8 + 4;
    Object.assign(el.style, {
      left:             `${Math.random() * 100}vw`,
      width:            `${size}px`,
      height:           `${size * (Math.random() > 0.5 ? 1 : 2.2)}px`,
      background:       colors[Math.floor(Math.random() * colors.length)],
      animationDuration:`${Math.random() * 1.8 + 1}s`,
      animationDelay:   `${Math.random() * 0.4}s`,
      borderRadius:     Math.random() > 0.5 ? '50%' : '2px',
    });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }
}
