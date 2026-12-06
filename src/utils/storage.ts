import type { CountdownEvent } from '../types/event';
import { isSafeHttpUrl } from './validation';

const STORAGE_KEY = 'pulse_custom_events_v1';

function isValidStoredEvent(candidate: unknown): candidate is CountdownEvent {
  if (typeof candidate !== 'object' || candidate === null) return false;
  const record = candidate as Record<string, unknown>;
  const source = record.source as Record<string, unknown> | undefined;
  return (
    typeof record.id === 'string' &&
    typeof record.title === 'string' &&
    typeof record.targetIso === 'string' &&
    !Number.isNaN(Date.parse(record.targetIso)) &&
    typeof source?.url === 'string' &&
    isSafeHttpUrl(source.url)
  );
}

/**
 * Loads validated custom countdown events from localStorage.
 */
export function loadCustomEvents(storage: Storage | undefined = globalThis.localStorage): CountdownEvent[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidStoredEvent);
  } catch (error) {
    console.error('[event-pulse] Failed to load custom events from storage:', error);
    return [];
  }
}

/**
 * Persists custom countdown events to localStorage.
 */
export function saveCustomEvents(
  events: readonly CountdownEvent[],
  storage: Storage | undefined = globalThis.localStorage,
): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch (error) {
    console.error('[event-pulse] Failed to persist custom events to storage:', error);
    throw error;
  }
}
