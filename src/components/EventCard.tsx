import type { CSSProperties, MouseEvent } from 'react';
import { ExternalLink, ShieldCheck, Sparkles, Trash2 } from 'lucide-react';
import { CATEGORY_MAP } from '../data/events';
import type { CountdownEvent } from '../types/event';
import {
  calculateTimeRemaining,
  formatLocalDateTime,
  getUrgencyLabel,
  getUrgencyLevel,
  padTwoDigits,
} from '../utils/time';

interface EventCardProps {
  readonly event: CountdownEvent;
  readonly nowMs: number;
  readonly isSelected: boolean;
  readonly onSelect: (eventId: string) => void;
  readonly onDeleteCustom?: (eventId: string) => void;
}

export function EventCard({
  event,
  nowMs,
  isSelected,
  onSelect,
  onDeleteCustom,
}: EventCardProps) {
  const remaining = calculateTimeRemaining(event.targetIso, nowMs);
  const urgency = getUrgencyLevel(remaining);
  const category = CATEGORY_MAP[event.category];

  const handleStopPropagation = (mouseEvent: MouseEvent) => {
    mouseEvent.stopPropagation();
  };

  return (
    <article
      className={`event-card ${isSelected ? 'is-selected' : ''}`}
      style={{ '--card-accent': category.accentHex } as CSSProperties}
      onClick={() => onSelect(event.id)}
      tabIndex={0}
      onKeyDown={(keyboardEvent) => {
        if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
          keyboardEvent.preventDefault();
          onSelect(event.id);
        }
      }}
    >
      <div className="card-accent-bar" />

      <div className="card-top">
        <span
          className="badge badge-category"
          style={{ '--badge-color': category.accentHex } as CSSProperties}
        >
          {category.label}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            className={`badge ${event.source.status === 'confirmed' ? 'badge-confirmed' : 'badge-expected'}`}
          >
            {event.source.status === 'confirmed' ? <ShieldCheck size={11} /> : <Sparkles size={11} />}
            {event.source.status === 'confirmed' ? '官方确认' : '路线图'}
          </span>

          {event.isCustom && onDeleteCustom && (
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '4px 6px' }}
              onClick={(mouseEvent) => {
                mouseEvent.stopPropagation();
                onDeleteCustom(event.id);
              }}
              aria-label={`删除 ${event.title}`}
            >
              <Trash2 size={12} />
            </button>
          )}
        </div>
      </div>

      <div className="card-organizer">
        {event.organizer} · {getUrgencyLabel(urgency)}
      </div>
      <h3 className="card-title">{event.title}</h3>
      <p className="card-summary">{event.releaseSummary}</p>

      <div className="mini-countdown" aria-label="实时倒计时">
        <div className="mini-unit">
          <span className="mini-value">{padTwoDigits(remaining.days)}</span>
          <span className="mini-label">天</span>
        </div>
        <div className="mini-unit">
          <span className="mini-value">{padTwoDigits(remaining.hours)}</span>
          <span className="mini-label">时</span>
        </div>
        <div className="mini-unit">
          <span className="mini-value">{padTwoDigits(remaining.minutes)}</span>
          <span className="mini-label">分</span>
        </div>
        <div className="mini-unit">
          <span className="mini-value" style={{ color: category.accentHex }}>
            {padTwoDigits(remaining.seconds)}
          </span>
          <span className="mini-label">秒</span>
        </div>
      </div>

      <div className="card-highlights">
        {event.highlights.slice(0, 3).map((item) => (
          <span key={item} className="card-highlight-tag">
            {item}
          </span>
        ))}
      </div>

      <div className="card-footer">
        <span>{formatLocalDateTime(event.targetIso)}</span>
        <a
          className="source-link"
          href={event.source.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleStopPropagation}
        >
          {event.source.label}
          <ExternalLink size={12} />
        </a>
      </div>
    </article>
  );
}
