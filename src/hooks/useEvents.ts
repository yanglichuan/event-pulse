import { useCallback, useMemo, useState } from 'react';
import { CURATED_EVENTS } from '../data/events';
import type { CountdownEvent, CustomEventDraft, EventCategory } from '../types/event';
import { loadCustomEvents, saveCustomEvents } from '../utils/storage';
import { createCustomEventFromDraft } from '../utils/validation';

export type CategoryFilter = EventCategory | 'all';

function sortEventsByProximity(events: readonly CountdownEvent[], nowMs: number): CountdownEvent[] {
  return [...events].sort((left, right) => {
    const leftDiff = Date.parse(left.targetIso) - nowMs;
    const rightDiff = Date.parse(right.targetIso) - nowMs;
    const isLeftPast = leftDiff < -10_800_000;
    const isRightPast = rightDiff < -10_800_000;
    if (isLeftPast !== isRightPast) return isLeftPast ? 1 : -1;
    return Date.parse(left.targetIso) - Date.parse(right.targetIso);
  });
}

function matchesSearchQuery(event: CountdownEvent, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const searchable = [
    event.title,
    event.organizer,
    event.releaseSummary,
    event.city,
    event.venue,
    ...event.highlights,
  ]
    .join(' ')
    .toLowerCase();
  return searchable.includes(normalizedQuery);
}

/**
 * Manages curated + user-created countdown events, filtering, and spotlight selection.
 */
export function useEvents(nowMs: number) {
  const [customEvents, setCustomEvents] = useState<CountdownEvent[]>(() => loadCustomEvents());
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [spotlightId, setSpotlightId] = useState<string>(CURATED_EVENTS[0].id);

  const allSortedEvents = useMemo(
    () => sortEventsByProximity([...CURATED_EVENTS, ...customEvents], nowMs),
    [customEvents, Math.floor(nowMs / 60_000)],
  );

  const filteredEvents = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return allSortedEvents.filter((event) => {
      const isCategoryMatch = selectedCategory === 'all' || event.category === selectedCategory;
      return isCategoryMatch && matchesSearchQuery(event, normalizedQuery);
    });
  }, [allSortedEvents, selectedCategory, searchQuery]);

  const spotlightEvent = useMemo(
    () => allSortedEvents.find((event) => event.id === spotlightId) ?? allSortedEvents[0],
    [allSortedEvents, spotlightId],
  );

  const addCustomEvent = useCallback((draft: CustomEventDraft) => {
    const created = createCustomEventFromDraft(draft);
    setCustomEvents((previous) => {
      const updated = [created, ...previous];
      saveCustomEvents(updated);
      return updated;
    });
    setSpotlightId(created.id);
    setSelectedCategory('all');
    return created;
  }, []);

  const removeCustomEvent = useCallback((eventId: string) => {
    setCustomEvents((previous) => {
      const updated = previous.filter((item) => item.id !== eventId);
      saveCustomEvents(updated);
      return updated;
    });
  }, []);

  return {
    allSortedEvents,
    filteredEvents,
    spotlightEvent,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    setSpotlightId,
    addCustomEvent,
    removeCustomEvent,
  };
}
