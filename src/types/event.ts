export type EventCategory = 'ai' | 'launch' | 'concert' | 'gaming';

export type VerificationStatus = 'confirmed' | 'expected';

export type UrgencyLevel = 'imminent' | 'soon' | 'upcoming' | 'horizon' | 'live' | 'past';

export type ViewMode = 'grid' | 'timeline';

export interface EventSource {
  readonly label: string;
  readonly url: string;
  readonly status: VerificationStatus;
}

export interface CountdownEvent {
  readonly id: string;
  readonly title: string;
  readonly organizer: string;
  readonly releaseSummary: string;
  readonly category: EventCategory;
  readonly targetIso: string;
  readonly announcedIso: string;
  readonly venue: string;
  readonly city: string;
  readonly highlights: readonly string[];
  readonly source: EventSource;
  readonly isCustom?: boolean;
}

export interface TimeRemaining {
  readonly totalMs: number;
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly isPast: boolean;
  readonly isLiveWindow: boolean;
}

export interface CategoryMeta {
  readonly id: EventCategory;
  readonly label: string;
  readonly accentVar: string;
  readonly accentHex: string;
}

export interface CustomEventDraft {
  readonly title: string;
  readonly organizer: string;
  readonly releaseSummary: string;
  readonly category: EventCategory;
  readonly targetDateTimeLocal: string;
  readonly venue: string;
  readonly sourceLabel: string;
  readonly sourceUrl: string;
  readonly highlightsText: string;
}
