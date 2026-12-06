import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { RECAP_SLOTS as SLOTS, type MonthRecap } from '../utils/recap';

// 월간 리캡: 이번 달 가장 많이 나온 감정을 글자 크기로 흩뿌린 한 장(9:16). 계산은 utils/recap.ts
export default function Recap({ data, onClose }: { data: MonthRecap; onClose: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    cardRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  const glow = useMemo(() => (data.art?.imageUrl ? { backgroundImage: `url("${data.art.imageUrl}")` } : undefined), [data.art]);

  return createPortal(
    <div className="recap-overlay" role="dialog" aria-modal="true" aria-label={`${data.month} 감정 리캡`} onClick={onClose}>
      <div ref={cardRef} tabIndex={-1} className="recap-card" onClick={(e) => e.stopPropagation()}>
        <div className="recap-glow" style={glow} aria-hidden="true" />
        <div className="recap-shade" aria-hidden="true" />
        <button type="button" className="recap-close" aria-label="리캡 닫기" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <p className="recap-month">{data.month}</p>
        <h2 className="recap-title">이번 달 가장 많이 머문 감정</h2>
        <ol className="recap-words">
          {data.words.map((w, i) => {
            const slot = SLOTS[i];
            if (!slot) return null;
            return (
              <li key={w} className={i === 0 ? 'first' : undefined} style={{ left: `${slot.left}%`, top: `${slot.top}%`, fontSize: `${slot.size}cqw` }}>
                <span className="sr-only">{i + 1}위 </span>{w}
              </li>
            );
          })}
        </ol>
        <div className="recap-foot">
          <span className="recap-logo">ARTMO</span>
          <span className="recap-date">artmo · {data.year}.{data.mm}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
