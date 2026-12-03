import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { artworkService } from '../services/artworkApi';
import ArtworkImage from './ArtworkImage';

// 홈 벽에 걸린 작품들: 실제 소장 작품 몇 점을 움직임 없이 한 줄로 건다.
// 들어올 때마다 다른 작품이 걸린다. 뒤에는 같은 작품들로 꾸민 전시실을 흐리게 깐다. 장식이라 화면 읽기 프로그램에는 숨긴다.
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
  if (!data || data.length === 0) return <div className="wall placeholder" aria-hidden="true" />;
  const pick = (i: number) => data[i % data.length]!;
  return (
    <>
      {/* 뒤편 전시실: 양옆 벽·안쪽 벽에 작품이 걸린 방을 흐리게 깐다(움직임 없음) */}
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
      </div>
      <div className="wall" aria-hidden="true">
        {data.map((art) => (
          <figure className="wall-item" key={art.id}>
            <ArtworkImage artwork={art} loading="eager" />
          </figure>
        ))}
      </div>
    </>
  );
}
