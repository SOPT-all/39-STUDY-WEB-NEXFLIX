import type { Timing } from './data';

const SCALE = 3500;
const seconds = (ms: number) => (ms / 1000).toFixed(1) + 's';

/** 요청 하나가 언제 출발해서 언제 끝났는지 보여주는 막대 */
export function TimeBar({ timing, tone = 'server', note }: { timing: Timing; tone?: 'server' | 'browser'; note?: string }) {
  const left = Math.min(100, (timing.start / SCALE) * 100);
  const width = Math.max(1.5, Math.min(100 - left, ((timing.end - timing.start) / SCALE) * 100));
  return (
    <div className={'timebar ' + tone}>
      <span className="timebar-label">
        {timing.label}
        <small>요청 #{timing.request}{note ? ' · ' + note : ''}</small>
      </span>
      <span className="timebar-track" aria-hidden="true">
        {[1, 2, 3].map((tick) => <i key={tick} style={{ left: (tick * 1000 / SCALE) * 100 + '%' }} />)}
        <b style={{ left: left + '%', width: width + '%' }} />
      </span>
      <span className="timebar-time">{seconds(timing.start)} → {seconds(timing.end)}</span>
    </div>
  );
}

export function Arrival({ ms, label = '화면 도착' }: { ms: number; label?: string }) {
  return <p className="arrival">⏱ {label} 약 <strong>{seconds(ms)}</strong> <small>(페이지 요청 기준)</small></p>;
}

export function Loading({ label }: { label: string }) {
  return <p role="status" className="loading">{label} 불러오는 중…</p>;
}
