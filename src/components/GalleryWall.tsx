import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { artworkService } from '../services/artworkApi';
import ArtworkImage from './ArtworkImage';

// 홈 뒤편 전시실: 실제 소장 작품을 양옆·안쪽 벽에 걸고 흐리게 깐다(움직임 없음).
// 들어올 때마다 다른 작품이 걸린다. 장식이라 화면 읽기 프로그램에는 숨긴다.
export default function GalleryWall() {
  const [offset] = useState(() => Math.floor(Math.random() * 500));
  const { data } = useQuery({
    queryKey: ['gallery-wall', offset],
    queryFn: async () => {
      const list = await artworkService.list({ limit: 5, offset });
      return list.length >= 3 ? list : artworkService.list({ limit: 5 });
    },
    staleTime: Infinity,
  });
  if (!data || data.length === 0) return null;
  const pick = (i: number) => data[i % data.length]!;
  return (
    <div className="room-bg" aria-hidden="true">
      <div className="rb-wall rb-left">
        {[0, 1, 2].map((i) => <ArtworkImage key={i} artwork={pick(i + 1)} loading="eager" />)}
      </div>
      <div className="rb-wall rb-back">
        {[0, 1, 2].map((i) => <ArtworkImage key={i} artwork={pick(i + 3)} loading="eager" />)}
      </div>
      <div className="rb-wall rb-right">
        {[0, 1, 2].map((i) => <ArtworkImage key={i} artwork={pick(i + 2)} loading="eager" />)}
      </div>
      <div className="rb-floor" />
      {/* 작품 앞 관람 차단봉: 황동 기둥 세 개와 늘어진 벨벳 줄 */}
      <svg className="rb-barrier" viewBox="0 0 300 70" preserveAspectRatio="none">
        <defs>
          <linearGradient id="brass" x1="0" x2="1">
            <stop offset="0" stopColor="#6b5129" /><stop offset="0.45" stopColor="#e2bf78" /><stop offset="1" stopColor="#5a431f" />
          </linearGradient>
        </defs>
        <path d="M14 14 Q82 40 150 14 M150 14 Q218 40 286 14" fill="none" stroke="#7a1f26" strokeWidth="4.5" strokeLinecap="round" />
        {[14, 150, 286].map((x) => (
          <g key={x}>
            <rect x={x - 2.5} y="12" width="5" height="50" fill="url(#brass)" />
            <circle cx={x} cy="11" r="4.5" fill="url(#brass)" />
            <ellipse cx={x} cy="63" rx="12" ry="3.5" fill="url(#brass)" />
          </g>
        ))}
      </svg>
    </div>
  );
}
