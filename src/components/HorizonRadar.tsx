import type { CSSProperties } from 'react';
import { Compass } from 'lucide-react';
import { CATEGORY_MAP } from '../data/events';
import type { CountdownEvent } from '../types/event';
import { calculateHorizonPosition, calculateTimeRemaining, formatRelativeDays } from '../utils/time';

interface HorizonRadarProps {
  readonly events: readonly CountdownEvent[];
  readonly activeEventId: string;
  readonly nowMs: number;
  readonly onSelectEvent: (eventId: string) => void;
}

export function HorizonRadar({
  events,
  activeEventId,
  nowMs,
  onSelectEvent,
}: HorizonRadarProps) {
  return (
    <section className="horizon-radar" aria-label="180天时间地平线雷达">
      <div className="horizon-header">
        <span className="horizon-title">
          <Compass size={15} color="#00d4ff" />
          时间地平线雷达 (180 天事件密度分布)
        </span>
        <span className="horizon-subtitle">点击任意节点即可切换上方焦点大屏</span>
      </div>

      <div className="radar-track-wrapper">
        <div className="radar-axis" />
        {events.map((event) => {
          const position = calculateHorizonPosition(event.targetIso, nowMs);
          const category = CATEGORY_MAP[event.category];
          const remaining = calculateTimeRemaining(event.targetIso, nowMs);
          const isActive = event.id === activeEventId;
          const edgeClass =
            position < 18 ? 'is-edge-left' : position > 82 ? 'is-edge-right' : '';

          return (
            <button
              key={event.id}
              type="button"
              className={`radar-node ${isActive ? 'is-active' : ''} ${edgeClass}`}
              style={
                {
                  left: `${position}%`,
                  '--node-color': category.accentHex,
                } as CSSProperties
              }
              onClick={() => onSelectEvent(event.id)}
              aria-label={`切换到 ${event.title} (${formatRelativeDays(remaining)})`}
            >
              <span className="radar-node-tooltip">
                {event.title} · {formatRelativeDays(remaining)}
              </span>
            </button>
          );
        })}

        <div className="radar-ticks">
          <span>NOW</span>
          <span>+30天</span>
          <span>+60天</span>
          <span>+90天</span>
          <span>+120天</span>
          <span>+180天</span>
        </div>
      </div>
    </section>
  );
}
