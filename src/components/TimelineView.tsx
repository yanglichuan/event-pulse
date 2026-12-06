import type { CSSProperties } from 'react';
import { ExternalLink } from 'lucide-react';
import { CATEGORY_MAP } from '../data/events';
import type { CountdownEvent } from '../types/event';
import {
  calculateTimeRemaining,
  formatLocalDateTime,
  formatMonthGroup,
  formatRelativeDays,
} from '../utils/time';

interface TimelineViewProps {
  readonly events: readonly CountdownEvent[];
  readonly nowMs: number;
  readonly onSelectEvent: (eventId: string) => void;
}

function groupEventsByMonth(events: readonly CountdownEvent[]): Array<[string, CountdownEvent[]]> {
  const groups = new Map<string, CountdownEvent[]>();
  for (const event of events) {
    const monthKey = formatMonthGroup(event.targetIso);
    const existing = groups.get(monthKey) ?? [];
    existing.push(event);
    groups.set(monthKey, existing);
  }
  return Array.from(groups.entries());
}

export function TimelineView({ events, nowMs, onSelectEvent }: TimelineViewProps) {
  const monthGroups = groupEventsByMonth(events);

  return (
    <div className="timeline-container">
      {monthGroups.map(([monthLabel, monthEvents]) => (
        <section key={monthLabel}>
          <div className="timeline-month-header">{monthLabel}</div>
          <div className="timeline-list">
            {monthEvents.map((event) => {
              const remaining = calculateTimeRemaining(event.targetIso, nowMs);
              const category = CATEGORY_MAP[event.category];
              return (
                <div
                  key={event.id}
                  className="timeline-row"
                  style={{ '--row-accent': category.accentHex } as CSSProperties}
                  onClick={() => onSelectEvent(event.id)}
                >
                  <div>
                    <div className="timeline-distance">{formatRelativeDays(remaining)}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
                      {formatLocalDateTime(event.targetIso)}
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span
                        className="badge badge-category"
                        style={{ '--badge-color': category.accentHex } as CSSProperties}
                      >
                        {category.label}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {event.organizer}
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 4 }}>
                      {event.title}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                      {event.releaseSummary}
                    </div>
                  </div>

                  <a
                    className="btn-ghost"
                    href={event.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(mouseEvent) => mouseEvent.stopPropagation()}
                  >
                    {event.source.label}
                    <ExternalLink size={12} />
                  </a>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
