import type { CSSProperties } from 'react';
import {
  CalendarPlus,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Maximize2,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_MAP } from '../data/events';
import type { CountdownEvent } from '../types/event';
import { downloadEventIcs } from '../utils/ics';
import {
  calculateCountdownProgress,
  calculateTimeRemaining,
  formatLocalDateTime,
  getUrgencyLabel,
  getUrgencyLevel,
  padTwoDigits,
} from '../utils/time';

interface HeroSpotlightProps {
  readonly event: CountdownEvent;
  readonly nowMs: number;
  readonly onEnterFocus: () => void;
}

export function HeroSpotlight({ event, nowMs, onEnterFocus }: HeroSpotlightProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const remaining = calculateTimeRemaining(event.targetIso, nowMs);
  const urgency = getUrgencyLevel(remaining);
  const progress = calculateCountdownProgress(event.announcedIso, event.targetIso, nowMs);
  const category = CATEGORY_MAP[event.category];

  const handleCopyShare = async () => {
    const shareText = `【${event.title}】距开启还有 ${remaining.days}天 ${padTwoDigits(remaining.hours)}:${padTwoDigits(remaining.minutes)}:${padTwoDigits(remaining.seconds)} | 看点：${event.releaseSummary} | 来源：${event.source.url}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setHasCopied(true);
      window.setTimeout(() => setHasCopied(false), 2000);
    } catch (error) {
      console.error('[event-pulse] Failed to copy share text:', error);
    }
  };

  return (
    <section
      className="hero-spotlight"
      style={{ '--hero-accent': category.accentHex } as CSSProperties}
      aria-label="当前焦点倒计时"
    >
      <div className="hero-glow" />
      <div className="hero-grid">
        <div>
          <div className="meta-row">
            <span
              className="badge badge-category"
              style={{ '--badge-color': category.accentHex } as CSSProperties}
            >
              {category.label}
            </span>
            <span
              className={`badge ${event.source.status === 'confirmed' ? 'badge-confirmed' : 'badge-expected'}`}
            >
              {event.source.status === 'confirmed' ? <ShieldCheck size={12} /> : <Sparkles size={12} />}
              {event.source.status === 'confirmed' ? '官方已确认日程' : '路线图预测窗口'}
            </span>
            <span className="badge badge-urgency">{getUrgencyLabel(urgency)}</span>
          </div>

          <div className="hero-organizer">{event.organizer}</div>
          <h2 className="hero-title">{event.title}</h2>
          <p className="hero-summary">{event.releaseSummary}</p>

          <div className="highlights-list">
            {event.highlights.map((highlight) => (
              <span key={highlight} className="highlight-chip">
                ✦ {highlight}
              </span>
            ))}
          </div>

          <div className="hero-meta-footer">
            <span className="hero-meta-item">
              <Clock size={14} />
              本地时间：{formatLocalDateTime(event.targetIso)}
            </span>
            <span className="hero-meta-item">
              <MapPin size={14} />
              {event.city} · {event.venue}
            </span>
          </div>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={onEnterFocus}>
              <Maximize2 size={14} />
              沉浸大屏模式
            </button>
            <button type="button" className="btn-ghost" onClick={() => downloadEventIcs(event)}>
              <CalendarPlus size={14} />
              导入日历 (.ics)
            </button>
            <button type="button" className="btn-ghost" onClick={handleCopyShare}>
              {hasCopied ? <Check size={14} color="#10e59b" /> : <Share2 size={14} />}
              {hasCopied ? '已复制倒计时简报' : '复制简报'}
            </button>
            <a
              className="btn-ghost"
              href={event.source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} />
              来源：{event.source.label}
            </a>
          </div>
        </div>

        <div className="chronometer-panel">
          <div className="chronometer-header">
            <span>T-MINUS CHRONOMETER</span>
            <span>{remaining.isLiveWindow ? 'ON AIR' : 'SYNCED 1HZ'}</span>
          </div>

          <div className="digits-grid">
            <div className="digit-cell">
              <span className="digit-value">{padTwoDigits(remaining.days)}</span>
              <span className="digit-label">DAYS 天</span>
            </div>
            <div className="digit-cell">
              <span className="digit-value">{padTwoDigits(remaining.hours)}</span>
              <span className="digit-label">HRS 时</span>
            </div>
            <div className="digit-cell">
              <span className="digit-value">{padTwoDigits(remaining.minutes)}</span>
              <span className="digit-label">MIN 分</span>
            </div>
            <div className="digit-cell digit-cell-seconds">
              <span className="digit-value">{padTwoDigits(remaining.seconds)}</span>
              <span className="digit-label">SEC 秒</span>
            </div>
          </div>

          <div className="progress-block">
            <div className="progress-labels">
              <span>等待进度 (官宣 → 开启)</span>
              <span>{progress.toFixed(1)}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
