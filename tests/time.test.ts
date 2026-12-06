import { describe, expect, it } from 'vitest';
import {
  calculateCountdownProgress,
  calculateHorizonPosition,
  calculateTimeRemaining,
  formatMonthGroup,
  formatRelativeDays,
  getUrgencyLevel,
  padTwoDigits,
} from '../src/utils/time';

describe('time utilities', () => {
  it('pads single digits and clamps negatives', () => {
    expect(padTwoDigits(4)).toBe('04');
    expect(padTwoDigits(12)).toBe('12');
    expect(padTwoDigits(-3)).toBe('00');
  });

  it('calculates exact remaining days, hours, minutes, and seconds', () => {
    const nowMs = Date.parse('2026-12-06T00:00:00Z');
    const result = calculateTimeRemaining('2026-12-10T03:15:45Z', nowMs);
    expect(result.days).toBe(4);
    expect(result.hours).toBe(3);
    expect(result.minutes).toBe(15);
    expect(result.seconds).toBe(45);
    expect(result.isPast).toBe(false);
    expect(result.isLiveWindow).toBe(false);
    expect(getUrgencyLevel(result)).toBe('imminent');
  });

  it('detects live window within 3 hours after start and past thereafter', () => {
    const startMs = Date.parse('2026-12-10T10:00:00Z');
    const liveResult = calculateTimeRemaining('2026-12-10T10:00:00Z', startMs + 60 * 60 * 1000);
    expect(liveResult.isLiveWindow).toBe(true);
    expect(liveResult.isPast).toBe(false);
    expect(getUrgencyLevel(liveResult)).toBe('live');
    expect(formatRelativeDays(liveResult)).toBe('LIVE NOW');

    const pastResult = calculateTimeRemaining('2026-12-10T10:00:00Z', startMs + 4 * 60 * 60 * 1000);
    expect(pastResult.isPast).toBe(true);
    expect(getUrgencyLevel(pastResult)).toBe('past');
  });

  it('throws RangeError on invalid ISO timestamps', () => {
    expect(() => calculateTimeRemaining('not-a-date', Date.now())).toThrow(RangeError);
  });

  it('computes countdown progress and horizon positions within bounds', () => {
    const announced = '2026-12-01T00:00:00Z';
    const target = '2026-12-11T00:00:00Z';
    const midpoint = Date.parse('2026-12-06T00:00:00Z');
    expect(calculateCountdownProgress(announced, target, midpoint)).toBe(50);
    expect(calculateHorizonPosition(target, midpoint)).toBeGreaterThan(3);
    expect(calculateHorizonPosition(target, midpoint)).toBeLessThan(10);
    expect(formatMonthGroup(target)).toBe('2026年12月');
  });
});
