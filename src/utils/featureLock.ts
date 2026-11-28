import { useEffect, useState } from 'react';

export const TWO_WEEKS_MS = 14 * 24 * 60 * 60 * 1000;
const LOCK_STORAGE_KEY = 'primordial_shop_quests_unlock_at_v1';

export interface LockCountdownState {
  isLocked: boolean;
  unlockAt: number;
  remainingMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedCompact: string;
  formattedFull: string;
  unlockDateLabel: string;
}

export function getShopAndQuestsUnlockAt(): number {
  const now = Date.now();
  if (typeof window === 'undefined') {
    return now + TWO_WEEKS_MS;
  }
  try {
    const raw = window.localStorage.getItem(LOCK_STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
    }
    const target = now + TWO_WEEKS_MS;
    window.localStorage.setItem(LOCK_STORAGE_KEY, String(target));
    return target;
  } catch {
    return now + TWO_WEEKS_MS;
  }
}

export function computeLockCountdown(unlockAt: number, now: number = Date.now()): LockCountdownState {
  const remainingMs = Math.max(0, unlockAt - now);
  const isLocked = remainingMs > 0;
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  const formattedCompact = isLocked
    ? days > 0
      ? `${days}d ${pad(hours)}h`
      : `${pad(hours)}h ${pad(minutes)}m`
    : 'Disponible';
  const formattedFull = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;

  let unlockDateLabel = '';
  try {
    unlockDateLabel = new Date(unlockAt).toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    unlockDateLabel = '';
  }

  return {
    isLocked,
    unlockAt,
    remainingMs,
    days,
    hours,
    minutes,
    seconds,
    formattedCompact,
    formattedFull,
    unlockDateLabel,
  };
}

export function useShopQuestsLock(): LockCountdownState {
  const [unlockAt] = useState<number>(() => getShopAndQuestsUnlockAt());
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    if (Date.now() >= unlockAt) return;
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [unlockAt]);

  return computeLockCountdown(unlockAt, now);
}
