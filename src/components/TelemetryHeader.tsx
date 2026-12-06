import { Plus, Radio } from 'lucide-react';
import { padTwoDigits } from '../utils/time';

interface TelemetryHeaderProps {
  readonly nowMs: number;
  readonly imminentCount: number;
  readonly totalCount: number;
  readonly onOpenAddModal: () => void;
}

function formatClock(nowMs: number, useUtc: boolean): string {
  const date = new Date(nowMs);
  const hours = useUtc ? date.getUTCHours() : date.getHours();
  const minutes = useUtc ? date.getUTCMinutes() : date.getMinutes();
  const seconds = useUtc ? date.getUTCSeconds() : date.getSeconds();
  return `${padTwoDigits(hours)}:${padTwoDigits(minutes)}:${padTwoDigits(seconds)}`;
}

export function TelemetryHeader({
  nowMs,
  imminentCount,
  totalCount,
  onOpenAddModal,
}: TelemetryHeaderProps) {
  return (
    <header className="telemetry-header">
      <div className="brand-group">
        <div className="brand-mark" aria-hidden="true">
          P
        </div>
        <div>
          <h1 className="brand-title">
            PULSE OBSERVATORY
            <span style={{ fontSize: 11, color: 'var(--accent-ai)', fontFamily: 'var(--font-mono)' }}>
              LIVE
            </span>
          </h1>
          <p className="brand-sub">全球 AI 发布会 · 科技盛会 · 演唱会实时倒计时与信息感知台</p>
        </div>
      </div>

      <div className="telemetry-right">
        <div className="telemetry-clock" aria-label="实时系统时钟">
          <Radio size={13} color="#00d4ff" />
          <span>
            本地 <strong>{formatClock(nowMs, false)}</strong>
          </span>
          <span style={{ opacity: 0.35 }}>|</span>
          <span>
            UTC <strong>{formatClock(nowMs, true)}</strong>
          </span>
        </div>

        <div className="imminent-pill" title={`共观测 ${totalCount} 场活动`}>
          <span className="pulse-dot" />
          <span>{imminentCount} 场临近 · 共 {totalCount} 场</span>
        </div>

        <button type="button" className="btn-primary" onClick={onOpenAddModal}>
          <Plus size={15} />
          添加倒计时
        </button>
      </div>
    </header>
  );
}
