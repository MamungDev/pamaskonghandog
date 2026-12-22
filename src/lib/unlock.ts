// Midnight in Manila (UTC+08:00) on December 25, 2026.
export const UNLOCK_AT = Date.UTC(2026, 11, 24, 16, 0, 0);

export function isUnlocked(now = Date.now()): boolean {
  return now >= UNLOCK_AT;
}
