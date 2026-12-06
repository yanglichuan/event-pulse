import type { CountdownEvent } from '../types/event';

const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000;

function formatIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(rawText: string): string {
  return rawText
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Builds an RFC 5545 compliant .ics calendar string for a countdown event.
 */
export function buildEventIcsContent(event: CountdownEvent, generatedAtMs = Date.now()): string {
  const startMs = Date.parse(event.targetIso);
  if (Number.isNaN(startMs)) {
    throw new RangeError(`Cannot generate ICS for invalid timestamp: ${event.targetIso}`);
  }

  const startDate = new Date(startMs);
  const endDate = new Date(startMs + DEFAULT_DURATION_MS);
  const stampDate = new Date(generatedAtMs);
  const description = `${event.releaseSummary}\n看点: ${event.highlights.join(' / ')}\n来源: ${event.source.url}`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PULSE Countdown Observatory//ZH',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(event.id)}@pulse-countdown`,
    `DTSTAMP:${formatIcsUtc(stampDate)}`,
    `DTSTART:${formatIcsUtc(startDate)}`,
    `DTEND:${formatIcsUtc(endDate)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(`${event.city} · ${event.venue}`)}`,
    `URL:${event.source.url}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

/**
 * Triggers a browser download of the generated .ics file.
 */
export function downloadEventIcs(event: CountdownEvent): void {
  const icsContent = buildEventIcsContent(event);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = `${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(objectUrl);
}
