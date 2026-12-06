import type { CountdownEvent, CustomEventDraft } from '../types/event';

const MAX_TITLE_LENGTH = 80;
const MAX_SUMMARY_LENGTH = 200;
const MAX_HIGHLIGHTS = 4;

export interface ValidationResult {
  readonly isValid: boolean;
  readonly errorMessage?: string;
}

/**
 * Validates that a URL uses an allowed web protocol (http or https) to prevent XSS.
 */
export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Validates a user-submitted custom countdown draft before creating an event.
 */
export function validateCustomEventDraft(draft: CustomEventDraft): ValidationResult {
  const trimmedTitle = draft.title.trim();
  if (!trimmedTitle || trimmedTitle.length > MAX_TITLE_LENGTH) {
    return { isValid: false, errorMessage: `事件名称需为 1–${MAX_TITLE_LENGTH} 个字符` };
  }
  if (!draft.organizer.trim()) {
    return { isValid: false, errorMessage: '请填写主办方或品牌名称（如 OpenAI / Apple）' };
  }
  const trimmedSummary = draft.releaseSummary.trim();
  if (!trimmedSummary || trimmedSummary.length > MAX_SUMMARY_LENGTH) {
    return { isValid: false, errorMessage: `发布/演出看点需为 1–${MAX_SUMMARY_LENGTH} 个字符` };
  }
  if (!draft.targetDateTimeLocal || Number.isNaN(Date.parse(draft.targetDateTimeLocal))) {
    return { isValid: false, errorMessage: '请选择有效的目标日期与时间' };
  }
  if (draft.sourceUrl.trim() && !isSafeHttpUrl(draft.sourceUrl)) {
    return { isValid: false, errorMessage: '来源链接必须以 http:// 或 https:// 开头' };
  }
  return { isValid: true };
}

/**
 * Converts a validated draft into a normalized CountdownEvent.
 */
export function createCustomEventFromDraft(
  draft: CustomEventDraft,
  nowMs = Date.now(),
): CountdownEvent {
  const validation = validateCustomEventDraft(draft);
  if (!validation.isValid) {
    throw new Error(validation.errorMessage ?? 'Invalid custom event draft');
  }

  const targetDate = new Date(draft.targetDateTimeLocal);
  const highlights = draft.highlightsText
    .split(/[,，\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, MAX_HIGHLIGHTS);

  const safeUrl = draft.sourceUrl.trim() || 'https://github.com';
  return {
    id: `custom-${nowMs}-${Math.random().toString(36).slice(2, 7)}`,
    title: draft.title.trim(),
    organizer: draft.organizer.trim(),
    releaseSummary: draft.releaseSummary.trim(),
    category: draft.category,
    targetIso: targetDate.toISOString(),
    announcedIso: new Date(nowMs).toISOString(),
    venue: draft.venue.trim() || '全球线上直播 / 自定义地点',
    city: '自定义观测',
    highlights: highlights.length > 0 ? highlights : ['自定义追踪事件'],
    source: {
      label: draft.sourceLabel.trim() || '用户自定义来源',
      url: safeUrl,
      status: 'confirmed',
    },
    isCustom: true,
  };
}
