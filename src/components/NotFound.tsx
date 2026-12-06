import { Link } from 'react-router-dom';
import { useRoom } from '../hooks/useRoom';

export default function NotFound() {
  useRoom();
  return (
    <section className="hall auth-room">
      <div className="stack auth-panel glass nf">
        <p className="nf-code" aria-hidden="true">404</p>
        <h1 className="nf-title">찾는 전시실이 없어요</h1>
        <p className="nf-desc">주소가 바뀌었거나 없는 페이지예요.</p>
        <div className="nf-actions">
          <Link to="/artworks" className="glass-btn ghost plain">갤러리 보기</Link>
          <Link to="/" className="glass-btn plain">홈으로</Link>
        </div>
      </div>
    </section>
  );
}
