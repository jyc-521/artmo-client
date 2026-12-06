import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import ArtworkImage from './ArtworkImage';
import { RECAP_SLOTS, RECAP_SLOTS_PC, RECAP_WORKS_MAX, type MonthRecap } from '../utils/recap';

// 월간 리캡. 모바일: 첫 화면은 감정 판, 아래로 내리면 한 달 요약. PC: 왼쪽 감정 판, 오른쪽 요약. 계산은 utils/recap.ts
export default function Recap({ data, name, saved, onClose, onSeeAll }: { data: MonthRecap; name: string; saved?: number; onClose: () => void; onSeeAll: () => void }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    sheetRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  // 모바일 작품 줄 아래 흰 스크롤 막대(아이폰은 기본 막대가 넘길 때만 잠깐 보여서 직접 그린다)
  const stripRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState({ left: 0, width: 100 });
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const update = () => {
      const width = el.scrollWidth > 0 ? Math.min(100, (el.clientWidth / el.scrollWidth) * 100) : 100;
      const max = el.scrollWidth - el.clientWidth;
      setBar({ width, left: max > 0 ? (el.scrollLeft / max) * (100 - width) : 0 });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    el.addEventListener('load', update, true); // 그림이 불러와지면 줄 길이가 바뀐다
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); el.removeEventListener('load', update, true); window.removeEventListener('resize', update); };
  }, []);

  const glow = data.art?.imageUrl ? { backgroundImage: `url("${data.art.imageUrl}")` } : undefined;
  const top3 = data.tagCounts.slice(0, 3);
  const max = top3[0]?.[1] ?? 1;
  const monthKo = `${Number(data.mm)}월`;

  return createPortal(
    <div className="recap-overlay" role="dialog" aria-modal="true" aria-label={`${data.month} 리캡`} onClick={onClose}>
      <div ref={sheetRef} tabIndex={-1} className="recap-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="recap-glow" style={glow} aria-hidden="true" />
        <div className="recap-shade" aria-hidden="true" />
        <button type="button" className="recap-close" aria-label="리캡 닫기" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        {/* 감정 판 */}
        <section className="recap-hero" aria-label="지난달 가장 많이 머문 감정">
          <p className="recap-month">{data.month}</p>
          <h2 className="recap-title">지난달 가장 많이 머문 감정</h2>
          <ol className="recap-words">
            {data.words.map((w, i) => {
              const m = RECAP_SLOTS[i];
              const d = RECAP_SLOTS_PC[i];
              if (!m || !d) return null;
              const style = { '--l': `${m.left}%`, '--t': `${m.top}%`, '--s': `${m.size}cqw`, '--l2': `${d.left}%`, '--t2': `${d.top}%`, '--s2': `${d.size}cqw` } as CSSProperties;
              return <li key={w} className={i === 0 ? 'first' : undefined} style={style}><span className="sr-only">{i + 1}위 </span>{w}</li>;
            })}
          </ol>
          <div className="recap-foot">
            <span className="recap-logo">ARTMO</span>
            <span className="recap-date">artmo · {data.year}.{data.mm}</span>
          </div>
          <p className="recap-more" aria-hidden="true">아래로 내려 한 달 돌아보기<span>↓</span></p>
        </section>

        {/* 한 달 요약 */}
        <section className="recap-dash" aria-label={`${monthKo} 돌아보기`}>
          <p className="recap-dash-eyebrow">{monthKo} 돌아보기</p>
          <p className="recap-lead">
            {name}님은 {data.days}일 동안 기분 {data.size}개를 남기고 작품 {data.artworks.length}점을 만났어요.
            {data.words[0] && <> 가장 오래 머문 감정은 <strong>#{data.words[0]}</strong>이에요.</>}
          </p>

          <dl className="recap-stats">
            <div><dt>남긴 기분</dt><dd>{data.size}</dd></div>
            <div><dt>만난 작품</dt><dd>{data.artworks.length}</dd></div>
            <div><dt>저장한 작품</dt><dd>{saved ?? '–'}</dd></div>
          </dl>

          {data.artworks.length > 0 && (
            <div className="recap-block">
              <h3 className="recap-label">지난달 만난 작품</h3>
              <ul className="recap-strip" ref={stripRef}>
                {data.artworks.slice(0, RECAP_WORKS_MAX).map((a) => (
                  <li key={a.id}><Link to={`/artworks/${a.id}`} onClick={onClose} aria-label={`${a.title} 자세히 보기`}><ArtworkImage artwork={a} className="recap-piece" /></Link></li>
                ))}
                {data.artworks.length > RECAP_WORKS_MAX && (
                  <li>
                    <button type="button" className="recap-more-works" onClick={onSeeAll}
                      aria-label={`나머지 ${data.artworks.length - RECAP_WORKS_MAX}점은 추천 기록에서 보기`}>
                      <span aria-hidden="true">…</span><small>+{data.artworks.length - RECAP_WORKS_MAX}</small>
                    </button>
                  </li>
                )}
              </ul>
              {bar.width < 100 && <div className="recap-scroll" aria-hidden="true"><i style={{ width: `${bar.width}%`, left: `${bar.left}%` }} /></div>}
            </div>
          )}

          <div className="recap-cols">
            <div className="recap-block">
              <h3 className="recap-label">가장 자주 느낀 감정</h3>
              <ol className="recap-bars">
                {top3.map(([tag, n]) => (
                  <li key={tag}><span>#{tag}</span><span className="recap-bar"><i style={{ width: `${(n / max) * 100}%` }} /></span></li>
                ))}
              </ol>
            </div>
            {data.artist && (
              <div className="recap-block">
                <h3 className="recap-label">가장 자주 만난 작가</h3>
                <p className="recap-artist">{data.artist.name}</p>
                <p className="recap-sub">{data.artist.count}번 만났어요 · <Link to="/artworks" onClick={onClose} className="plain">갤러리에서 더 보기</Link></p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>,
    document.body,
  );
}
