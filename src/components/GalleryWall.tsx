import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { artworkService } from '../services/artworkApi';
import ArtworkImage from './ArtworkImage';

// 홈 벽에 걸린 작품들: 실제 소장 작품 몇 점을 움직임 없이 한 줄로 건다.
// 들어올 때마다 다른 작품이 걸리고, 각 작품 위에는 작은 조명이 떨어진다. 장식이라 화면 읽기 프로그램에는 숨긴다.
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
  return (
    <div className="wall" aria-hidden="true">
      {data.map((art) => (
        <figure className="wall-item" key={art.id}>
          <ArtworkImage artwork={art} loading="eager" />
        </figure>
      ))}
    </div>
  );
}
