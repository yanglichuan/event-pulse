import type { TimeRemaining, UrgencyLevel } from '../types/event';

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;
const LIVE_WINDOW_MS = 3 * MS_PER_HOUR;
const IMMINENT_THRESHOLD_DAYS = 7;
const SOON_THRESHOLD_DAYS = 35;
const UPCOMING_THRESHOLD_DAYS = 100;
const HORIZON_WINDOW_DAYS = 185;

/**
 * Pads a non-negative integer to at least two digits.
 */
export function padTwoDigits(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

/**
 * Calculates remaining days, hours, minutes, and seconds between nowMs and targetIso.
 */
export function calculateTimeRemaining(targetIso: string, nowMs: number): TimeRemaining {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    throw new RangeError(`Invalid target ISO timestamp: ${targetIso}`);
  }

  const diffMs = targetMs - nowMs;
  const isLiveWindow = diffMs <= 0 && Math.abs(diffMs) <= LIVE_WINDOW_MS;
  const isPast = diffMs < -LIVE_WINDOW_MS;
  const clampedMs = Math.max(0, diffMs);

  const days = Math.floor(clampedMs / MS_PER_DAY);
  const hours = Math.floor((clampedMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((clampedMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((clampedMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return { totalMs: diffMs, days, hours, minutes, seconds, isPast, isLiveWindow };
}

/**
 * Derives a semantic urgency tier to drive visual hierarchy and color cues.
 */
export function getUrgencyLevel(remaining: TimeRemaining): UrgencyLevel {
  if (remaining.isLiveWindow) return 'live';
  if (remaining.isPast) return 'past';
  if (remaining.days < IMMINENT_THRESHOLD_DAYS) return 'imminent';
  if (remaining.days < SOON_THRESHOLD_DAYS) return 'soon';
  if (remaining.days < UPCOMING_THRESHOLD_DAYS) return 'upcoming';
  return 'horizon';
}

/**
 * Returns a human-readable urgency label in Chinese.
 */
export function getUrgencyLabel(level: UrgencyLevel): string {
  const labels: Record<UrgencyLevel, string> = {
    live: '正在进行中',
    imminent: '即将揭晓',
    soon: '本月焦点',
    upcoming: '蓄势待发',
    horizon: '远期观测',
    past: '已结束',
  };
  return labels[level];
}

/**
 * Computes elapsed progress percentage from announcement date to target date (0..100).
 */
export function calculateCountdownProgress(
  announcedIso: string,
  targetIso: string,
  nowMs: number,
): number {
  const startMs = Date.parse(announcedIso);
  const endMs = Date.parse(targetIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) {
    return 0;
  }
  const ratio = (nowMs - startMs) / (endMs - startMs);
  return Math.min(100, Math.max(0, Math.round(ratio * 1000) / 10));
}

/**
 * Computes horizontal radar position (0..100%) across the 185-day observation horizon.
 */
export function calculateHorizonPosition(targetIso: string, nowMs: number): number {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) return 0;
  const daysUntil = (targetMs - nowMs) / MS_PER_DAY;
  if (daysUntil <= 0) return 2;
  const normalized = Math.min(1, daysUntil / HORIZON_WINDOW_DAYS);
  return Math.round((3 + normalized * 94) * 10) / 10;
}

/**
 * Formats an ISO timestamp into a clean local date/time string.
 */
export function formatLocalDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

/**
 * Formats a month grouping header (e.g., "2027年01月").
 */
export function formatMonthGroup(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '未知时间';
  const year = date.getFullYear();
  const month = padTwoDigits(date.getMonth() + 1);
  return `${year}年${month}月`;
}

/**
 * Formats relative day distance for intuitive timeline scanning.
 */
export function formatRelativeDays(remaining: TimeRemaining): string {
  if (remaining.isLiveWindow) return 'LIVE NOW';
  if (remaining.isPast) return '已结束';
  if (remaining.days === 0) return `${remaining.hours} 小时后`;
  return `${remaining.days} 天后`;
}
