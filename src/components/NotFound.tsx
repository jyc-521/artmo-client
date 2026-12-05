import { Link } from 'react-router-dom';
import { useRoom } from '../hooks/useRoom';

export default function NotFound() {
  useRoom();
  return (
    <section className="hall auth-room">
      <div className="stack auth-panel center">
        <p className="hall-eyebrow">404</p>
        <h1 className="hall-title">찾는 전시실이 없어요</h1>
        <p className="hall-desc">주소가 바뀌었거나 없는 페이지예요.</p>
        <Link to="/" className="btn">홈으로</Link>
      </div>
    </section>
  );
}
