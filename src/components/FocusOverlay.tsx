import { useEffect } from 'react';
import { ExternalLink, Minimize2 } from 'lucide-react';
import { CATEGORY_MAP } from '../data/events';
import type { CountdownEvent } from '../types/event';
import { calculateTimeRemaining, formatLocalDateTime, padTwoDigits } from '../utils/time';

interface FocusOverlayProps {
  readonly event: CountdownEvent;
  readonly nowMs: number;
  readonly onExit: () => void;
}

export function FocusOverlay({ event, nowMs, onExit }: FocusOverlayProps) {
  const remaining = calculateTimeRemaining(event.targetIso, nowMs);
  const category = CATEGORY_MAP[event.category];

  useEffect(() => {
    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit]);

  return (
    <div className="focus-overlay" role="dialog" aria-modal="true" aria-label="沉浸大屏倒计时">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: category.accentHex }}>
          PULSE FOCUS MODE // {event.organizer}
        </span>
        <button type="button" className="btn-ghost" onClick={onExit}>
          <Minimize2 size={14} />
          退出大屏 (ESC)
        </button>
      </div>

      <div className="focus-center">
        <div
          className="badge badge-category"
          style={{ borderColor: category.accentHex, color: category.accentHex, marginBottom: 16 }}
        >
          {category.label} · {event.city}
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', margin: '0 0 12px', fontWeight: 800 }}>
          {event.title}
        </h2>
        <p style={{ fontSize: 17, color: 'var(--text-secondary)', maxWidth: 740, margin: '0 auto' }}>
          {event.releaseSummary}
        </p>

        <div className="focus-digits">
          <div className="focus-digit-box">
            <span className="focus-digit-value">{padTwoDigits(remaining.days)}</span>
            <span className="focus-digit-label">DAYS 天</span>
          </div>
          <div className="focus-digit-box">
            <span className="focus-digit-value">{padTwoDigits(remaining.hours)}</span>
            <span className="focus-digit-label">HOURS 时</span>
          </div>
          <div className="focus-digit-box">
            <span className="focus-digit-value">{padTwoDigits(remaining.minutes)}</span>
            <span className="focus-digit-label">MINUTES 分</span>
          </div>
          <div className="focus-digit-box">
            <span className="focus-digit-value" style={{ color: category.accentHex }}>
              {padTwoDigits(remaining.seconds)}
            </span>
            <span className="focus-digit-label">SECONDS 秒</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, color: 'var(--text-secondary)', fontSize: 14 }}>
          <span>开启时间：{formatLocalDateTime(event.targetIso)}</span>
          <a
            href={event.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
            style={{ color: category.accentHex }}
          >
            官方来源：{event.source.label}
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
        PRESS ESC TO RETURN TO OBSERVATORY
      </div>
    </div>
  );
}
