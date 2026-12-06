import { useState } from 'react';
import type { FormEvent } from 'react';
import { X } from 'lucide-react';
import { CATEGORY_LIST } from '../data/events';
import type { CustomEventDraft, EventCategory } from '../types/event';
import { validateCustomEventDraft } from '../utils/validation';

interface AddEventModalProps {
  readonly onClose: () => void;
  readonly onSubmit: (draft: CustomEventDraft) => void;
}

const INITIAL_DRAFT: CustomEventDraft = {
  title: '',
  organizer: '',
  releaseSummary: '',
  category: 'ai',
  targetDateTimeLocal: '2027-01-20T10:00',
  venue: '',
  sourceLabel: '',
  sourceUrl: '',
  highlightsText: '',
};

export function AddEventModal({ onClose, onSubmit }: AddEventModalProps) {
  const [draft, setDraft] = useState<CustomEventDraft>(INITIAL_DRAFT);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const updateField = <K extends keyof CustomEventDraft>(key: K, value: CustomEventDraft[K]) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (formEvent: FormEvent) => {
    formEvent.preventDefault();
    const validation = validateCustomEventDraft(draft);
    if (!validation.isValid) {
      setErrorMessage(validation.errorMessage ?? '请检查表单输入');
      return;
    }
    onSubmit(draft);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="添加自定义倒计时">
      <div className="modal-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 18 }}>添加自定义倒计时观测</h3>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--text-secondary)' }}>
              追踪任意发布会、演唱会开票或产品上线，自动保存至本地浏览器
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="关闭弹窗">
            <X size={15} />
          </button>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div>
            <label className="field-label" htmlFor="evt-title">
              事件名称 *
            </label>
            <input
              id="evt-title"
              className="field-input"
              placeholder="例如：OpenAI 春季特别发布会 / Apple WWDC 2027"
              value={draft.title}
              onChange={(event) => updateField('title', event.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div>
              <label className="field-label" htmlFor="evt-org">
                主办方 / 品牌 *
              </label>
              <input
                id="evt-org"
                className="field-input"
                placeholder="例如：OpenAI / Apple / 杰威尔音乐"
                value={draft.organizer}
                onChange={(event) => updateField('organizer', event.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="evt-cat">
                事件分类 *
              </label>
              <select
                id="evt-cat"
                className="field-input"
                value={draft.category}
                onChange={(event) => updateField('category', event.target.value as EventCategory)}
              >
                {CATEGORY_LIST.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label className="field-label" htmlFor="evt-date">
                目标日期与时间 *
              </label>
              <input
                id="evt-date"
                type="datetime-local"
                className="field-input"
                value={draft.targetDateTimeLocal}
                onChange={(event) => updateField('targetDateTimeLocal', event.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="evt-venue">
                地点 / 直播平台
              </label>
              <input
                id="evt-venue"
                className="field-input"
                placeholder="例如：YouTube 直播 / 上海体育场"
                value={draft.venue}
                onChange={(event) => updateField('venue', event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="evt-summary">
              将于该时间发布 / 演出什么？ *
            </label>
            <input
              id="evt-summary"
              className="field-input"
              placeholder="一句话概括核心发布内容或演出亮点"
              value={draft.releaseSummary}
              onChange={(event) => updateField('releaseSummary', event.target.value)}
            />
          </div>

          <div>
            <label className="field-label" htmlFor="evt-highlights">
              核心看点标签（用逗号分隔，最多 4 个）
            </label>
            <input
              id="evt-highlights"
              className="field-input"
              placeholder="例如：新一代推理模型, API 降价, 现场 Demo"
              value={draft.highlightsText}
              onChange={(event) => updateField('highlightsText', event.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div>
              <label className="field-label" htmlFor="evt-src-label">
                信息来源名称
              </label>
              <input
                id="evt-src-label"
                className="field-input"
                placeholder="例如：OpenAI Blog / 大麦网"
                value={draft.sourceLabel}
                onChange={(event) => updateField('sourceLabel', event.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="evt-src-url">
                来源链接 (https://)
              </label>
              <input
                id="evt-src-url"
                type="url"
                className="field-input"
                placeholder="https://openai.com/news"
                value={draft.sourceUrl}
                onChange={(event) => updateField('sourceUrl', event.target.value)}
              />
            </div>
          </div>

          {errorMessage && <div className="form-error">{errorMessage}</div>}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
            <button type="button" className="btn-ghost" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn-primary">
              加入倒计时观测站
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
