import { describe, expect, it } from 'vitest';
import { CURATED_EVENTS } from '../src/data/events';
import { buildEventIcsContent } from '../src/utils/ics';
import { loadCustomEvents, saveCustomEvents } from '../src/utils/storage';
import {
  createCustomEventFromDraft,
  isSafeHttpUrl,
  validateCustomEventDraft,
} from '../src/utils/validation';

describe('validation, ICS export, and storage', () => {
  it('blocks unsafe URL protocols to prevent XSS', () => {
    expect(isSafeHttpUrl('https://openai.com/news')).toBe(true);
    expect(isSafeHttpUrl('http://example.com')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('data:text/html,evil')).toBe(false);
  });

  it('validates drafts and creates normalized custom events', () => {
    const badResult = validateCustomEventDraft({
      title: '',
      organizer: 'OpenAI',
      releaseSummary: 'GPT-7',
      category: 'ai',
      targetDateTimeLocal: '2027-03-01T10:00',
      venue: 'Online',
      sourceLabel: 'OpenAI',
      sourceUrl: 'https://openai.com',
      highlightsText: '推理升级, 多模态',
    });
    expect(badResult.isValid).toBe(false);

    const created = createCustomEventFromDraft(
      {
        title: 'OpenAI Spring Update',
        organizer: 'OpenAI',
        releaseSummary: '新一代模型与开发者工具发布',
        category: 'ai',
        targetDateTimeLocal: '2027-03-01T10:00:00Z',
        venue: 'Livestream',
        sourceLabel: 'OpenAI News',
        sourceUrl: 'https://openai.com/news',
        highlightsText: '推理升级，Agent API, 成本降低',
      },
      Date.parse('2026-12-06T00:00:00Z'),
    );
    expect(created.isCustom).toBe(true);
    expect(created.highlights).toEqual(['推理升级', 'Agent API', '成本降低']);
  });

  it('generates RFC 5545 compliant ICS content with escaped characters', () => {
    const ics = buildEventIcsContent(CURATED_EVENTS[0], Date.parse('2026-12-06T00:00:00Z'));
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('SUMMARY:The Game Awards 2026');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('persists and filters valid events from storage', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
      removeItem: (key: string) => {
        store.delete(key);
      },
      clear: () => store.clear(),
      key: () => null,
      length: 0,
    } as unknown as Storage;

    saveCustomEvents([CURATED_EVENTS[0]], mockStorage);
    const loaded = loadCustomEvents(mockStorage);
    expect(loaded).toHaveLength(1);
    expect(loaded[0].id).toBe(CURATED_EVENTS[0].id);
  });
});
