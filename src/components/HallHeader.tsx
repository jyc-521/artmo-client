import type { ReactNode } from 'react';

// 갤러리·마이·협찬 화면 위쪽. 홈 전시실 사진을 어둡게 깔고 그 위에 제목을 둔다.
export default function HallHeader({ eyebrow, title, desc, action }: { eyebrow?: string; title: ReactNode; desc?: ReactNode; action?: ReactNode }) {
  return (
    <header className="hall-head">
      <div className="hall-head-text">
        {eyebrow && <p className="hall-eyebrow">{eyebrow}</p>}
        <h1 className="hall-title">{title}</h1>
        {desc && <p className="hall-desc">{desc}</p>}
      </div>
      {action}
    </header>
  );
}
