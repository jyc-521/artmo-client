// 모든 화면 아래 푸터: 출처 표기와 약관·개인정보처리방침 링크(정적 페이지).
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-brand"><span className="logo">ARTMO</span> © 2026</p>
        <p className="site-footer-credit">
          작품 출처: 메트로폴리탄 미술관 Open Access(퍼블릭 도메인) · 해석: Google Gemini
        </p>
        <nav className="site-footer-links" aria-label="약관과 정책">
          <a href="/terms.html">이용약관</a>
          <a href="/privacy.html"><b>개인정보처리방침</b></a>
          <a href="/sources.html">작품 출처</a>
        </nav>
      </div>
    </footer>
  );
}
