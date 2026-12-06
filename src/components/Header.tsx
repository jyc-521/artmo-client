import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// 마이페이지는 로그인 전에도 보여 준다(누르면 로그인 화면으로 안내). 실제 권한은 서버가 검사한다.
export default function Header() {
  const { isAuthenticated, isAdmin } = useAuth();
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="ARTMO 홈">ARTMO</Link>
        <nav className="topnav" aria-label="주 메뉴">
          <NavLink to="/" end>기분 쓰기</NavLink>
          <NavLink to="/artworks">갤러리</NavLink>
          <NavLink to="/sponsor">작품 협찬</NavLink>
          {isAdmin && <NavLink to="/admin">관리자</NavLink>}
          <NavLink to="/me">마이페이지</NavLink>
          {!isAuthenticated && <Link to="/login" className="login-pill">로그인</Link>}
        </nav>
        {/* 모바일 머리글: 마이페이지 + (로그인 전이면) 로그인 */}
        <div className="header-mobile">
          {isAdmin && <NavLink to="/admin" className="header-my">관리자</NavLink>}
          <NavLink to="/me" className="header-my">마이페이지</NavLink>
          {!isAuthenticated && <Link to="/login" className="login-pill">로그인</Link>}
        </div>
      </div>
    </header>
  );
}
