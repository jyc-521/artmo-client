import { Global, css } from '@emotion/react';
import { theme } from './theme';

const c = theme.color;
const r = theme.room;

const styles = css`
  *, *::before, *::after { box-sizing: border-box; }
  html, body, #root { margin: 0; min-height: 100%; }
  body {
    background: ${c.bg}; color: ${c.text}; font-family: ${theme.font.sans};
    font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased;
    word-break: keep-all; overflow-wrap: anywhere;
  }
  a { color: ${c.accent}; }
  a:hover { color: ${c.text}; }
  button, input, textarea, select { font: inherit; color: inherit; }
  :focus-visible { outline: 3px solid ${c.accent}; outline-offset: 2px; }
  img { max-width: 100%; display: block; }
  .serif { font-family: ${theme.font.serif}; }
  .muted { color: ${c.textMuted}; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }
  .page { width: 100%; max-width: ${theme.maxWidth}; margin: 0 auto; padding: 32px 20px 120px; flex: 1; }
  .page.wide { max-width: ${theme.wideWidth}; }
  @media (min-width: 900px) { .page { padding-bottom: 64px; } }

  .header { position: sticky; top: 0; z-index: 10; background: ${c.bg}; border-bottom: 1px solid ${c.line}; }
  .header-inner { max-width: ${theme.wideWidth}; margin: 0 auto; height: 60px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .logo { font-family: ${theme.font.serif}; font-weight: 700; font-size: 20px; letter-spacing: 4px; color: ${c.text}; text-decoration: none; }
  .topnav { display: none; gap: 28px; align-items: center; }
  .topnav a { text-decoration: none; color: ${c.text}; padding: 10px 0; }
  .topnav a.active { color: ${c.accent}; font-weight: 600; }
  @media (min-width: 900px) { .topnav { display: flex; } .header-mobile { display: none !important; } }
  .header-mobile { display: flex; align-items: center; gap: 14px; }
  .header-my { text-decoration: none; color: ${c.text}; font-size: 14px; font-weight: 600; padding: 8px 2px; }
  .header-my.active { color: ${c.accent}; }

  .bottomnav { position: fixed; bottom: 0; left: 0; right: 0; z-index: 10; height: 64px; background: ${c.surface}; border-top: 1px solid ${c.line}; display: grid; grid-template-columns: repeat(3, 1fr); }
  .bottomnav a { display: flex; align-items: center; justify-content: center; text-decoration: none; color: ${c.textMuted}; font-size: 14px; }
  .bottomnav a.active { color: ${c.accent}; font-weight: 700; }
  @media (min-width: 900px) { .bottomnav { display: none; } }
  /* 푸터: 작은 회색 글씨, 모바일은 세 줄로 쌓고 아래 메뉴(64px) 위에 둔다 */
  .site-footer { background: #15120F; border-top: 1px solid rgba(238, 231, 220, 0.08); color: rgba(238, 231, 220, 0.55); font-size: 13px; }
  .site-footer-inner { max-width: 1440px; margin: 0 auto; padding: 28px 24px 92px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
  .site-footer p { margin: 0; line-height: 1.6; }
  .site-footer-brand { display: flex; align-items: baseline; gap: 10px; }
  .site-footer-brand .logo { font-size: 15px; color: #EEE7DC; letter-spacing: 0.24em; }
  .site-footer-links { display: flex; gap: 18px; flex-wrap: wrap; }
  body .site-footer .site-footer-links a { color: rgba(238, 231, 220, 0.75); text-decoration: none; }
  body .site-footer .site-footer-links a:hover { color: #EEE7DC; }
  .site-footer-links b { color: #EEE7DC; font-weight: 700; }
  /* PC: 푸터 높이(78px)를 고정하고 홈·로그인 판이 그만큼 줄어 첫 화면 안에 함께 들어간다. 모바일은 내려야 보인다. */
  @media (min-width: 900px) {
    .site-footer { height: 78px; box-sizing: border-box; }
    .site-footer-inner { height: 100%; flex-direction: row; align-items: center; justify-content: space-between; padding: 0 48px; gap: 24px; }
  }

  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; padding: 0 24px; border-radius: ${theme.radius.md}; border: 1px solid ${c.accent}; background: ${c.accent}; color: ${c.accentText}; font-weight: 600; font-size: 16px; cursor: pointer; text-decoration: none; }
  .btn:hover { color: ${c.accentText}; filter: brightness(1.12); }
  .btn.secondary { background: transparent; color: ${c.accent}; }
  .btn.secondary:hover { color: ${c.accent}; background: ${c.surfaceMuted}; filter: none; }
  .btn.ghost { background: transparent; border-color: transparent; color: ${c.text}; padding: 0 8px; }
  .btn.ghost:hover { color: ${c.accent}; filter: none; }
  .btn.small { min-height: 44px; padding: 0 16px; font-size: 14px; white-space: nowrap; }
  .glass-btn.small { min-height: 36px; padding: 0 14px; font-size: 13px; white-space: nowrap; }
  .btn.danger { background: ${c.danger}; border-color: ${c.danger}; }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; filter: none; }
  .btn-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }

  .field { display: flex; flex-direction: column; gap: 6px; }
  .field label, .label { font-size: 14px; color: ${c.textMuted}; }
  .input, .textarea { width: 100%; border: 1px solid ${c.line}; border-radius: ${theme.radius.md}; background: ${c.surface}; padding: 14px 16px; font-size: 16px; }
  .input:focus, .textarea:focus { border-color: ${c.accent}; outline: none; box-shadow: 0 0 0 3px rgba(31, 58, 95, 0.15); }
  .textarea { resize: none; line-height: 1.6; }
  .field-error { color: ${c.danger}; font-size: 14px; }
  .field-help { display: flex; justify-content: space-between; font-size: 13px; color: ${c.textMuted}; }

  .notice { background: ${c.surfaceMuted}; border-radius: ${theme.radius.md}; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; }
  .support-note { margin-top: 20px; padding-top: 16px; border-top: 1px solid ${c.line}; font-size: 14px; color: ${c.textMuted}; }
  .support-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 14px; }
  .support-list a { color: ${c.accent}; text-decoration: underline; text-underline-offset: 3px; }
  .tag { display: inline-flex; align-items: center; min-height: 32px; padding: 0 12px; border: 1px solid ${c.line}; border-radius: ${theme.radius.pill}; font-size: 13px; background: ${c.surface}; color: ${c.text}; }
  .tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
  .chip { flex-shrink: 0; min-height: 40px; padding: 0 16px; border-radius: ${theme.radius.pill}; border: 1px solid ${c.line}; background: ${c.surface}; cursor: pointer; font-size: 14px; }
  .chip[aria-pressed='true'] { background: ${c.accent}; border-color: ${c.accent}; color: ${c.accentText}; }

  .tabs { display: grid; grid-template-columns: repeat(2, 1fr); border-bottom: 1px solid ${c.line}; margin-bottom: 16px; }
  .tab { min-height: 48px; background: none; border: 0; border-bottom: 2px solid transparent; cursor: pointer; color: ${c.textMuted}; font-size: 15px; }
  .tab[aria-selected='true'] { color: ${c.text}; font-weight: 700; border-color: ${c.text}; }

  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 14px; }
  @media (min-width: 900px) { .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px 24px; } }
  .tile { display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: ${c.text}; }
  .tile-img { aspect-ratio: 4 / 5; width: 100%; object-fit: cover; background: ${c.imagePlaceholder}; border-radius: ${theme.radius.sm}; }
  .tile-title { font-family: ${theme.font.serif}; font-weight: 600; font-size: 15px; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .tile-artist { font-size: 13px; color: ${c.textMuted}; }

  /* 작품은 테두리 없이 그림자만 — 액자 매트처럼 보이는 흰 여백을 두지 않는다. */
  .artwork-frame { display: flex; justify-content: center; align-items: center; }
  .artwork-frame img { width: auto; max-width: 100%; max-height: 70vh; box-shadow: 0 12px 32px rgba(43, 39, 36, 0.22); }
  .quote { font-family: ${theme.font.serif}; font-size: 22px; line-height: 1.55; font-weight: 600; margin: 0; }
  .work-title { font-family: ${theme.font.serif}; font-size: 22px; font-weight: 700; margin: 0; line-height: 1.4; }
  .h1 { font-family: ${theme.font.serif}; font-size: 30px; line-height: 1.4; font-weight: 700; margin: 0; }
  @media (min-width: 900px) { .h1 { font-size: 40px; } .quote { font-size: 26px; } }
  .h2 { font-family: ${theme.font.serif}; font-size: 20px; margin: 0; }
  .stack { display: flex; flex-direction: column; gap: 20px; }
  .stack.tight { gap: 8px; }
  .row-between { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
  .card { background: ${c.surface}; border: 1px solid ${c.line}; border-radius: ${theme.radius.md}; padding: 20px; }
  .list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
  .status { font-size: 13px; padding: 2px 10px; border-radius: ${theme.radius.pill}; background: ${c.surfaceMuted}; }
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th, td { text-align: left; padding: 12px 10px; border-bottom: 1px solid ${c.line}; vertical-align: middle; }
  th { color: ${c.textMuted}; font-weight: 600; }

  .result-layout { display: flex; flex-direction: column; gap: 24px; }
  @media (min-width: 900px) { .result-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: start; } }

  /* 어두운 전시실 (결과 화면). ResultPage가 body에 room 클래스를 붙인다. */
  body.room { background: ${r.bg}; color: ${r.text}; }
  body.room a { color: ${r.accent}; }
  body.room a:hover { color: ${r.text}; }
  body.room :focus-visible { outline-color: ${r.accent}; }
  body.room .muted { color: ${r.textMuted}; }
  body.room .header { background: ${r.bg}; border-bottom-color: ${r.line}; }
  body.room .logo, body.room .topnav a, body.room .header-my { color: ${r.text}; }
  body.room .header-my.active { color: ${r.accent}; }
  body.room .topnav a.active { color: ${r.accent}; }
  body.room .bottomnav { background: ${r.surface}; border-top-color: ${r.line}; }
  body.room .bottomnav a { color: ${r.textMuted}; }
  body.room .bottomnav a.active { color: ${r.accent}; }
  body.room .btn { background: ${r.accent}; border-color: ${r.accent}; color: ${r.accentText}; }
  body.room .btn:hover { color: ${r.accentText}; }
  body.room .btn.secondary { background: transparent; color: ${r.accent}; }
  body.room .btn.secondary:hover { background: ${r.surface}; color: ${r.accent}; }
  body.room .btn.ghost { background: transparent; border-color: transparent; color: ${r.textMuted}; }
  body.room .btn.ghost:hover { color: ${r.text}; }
  body.room .tag { background: transparent; border-color: ${r.accentSoft}; color: ${r.accent}; }
  body.room .spinner { border-color: ${r.line}; border-top-color: ${r.accent}; }

  /* 작품 색이 화면 배경에 번지는 잔광. 작품 이미지에는 씌우지 않는다. */
  .room-ambient { position: fixed; inset: 0; z-index: -2; background-size: cover; background-position: center; opacity: 0; transition: opacity 1.6s ease; }
  .room-ambient.on { opacity: 0.85; }
  .room-ambient::after { content: ''; position: absolute; inset: 0;
    background: linear-gradient(to bottom, rgba(18,17,16,0.15) 0%, rgba(18,17,16,0.4) 40%, rgba(18,17,16,0.88) 65%, ${r.bg} 90%); }
  @media (min-width: 900px) {
    .room-ambient::after { background: radial-gradient(ellipse 60% 85% at 28% 50%, rgba(18,17,16,0.3), rgba(18,17,16,0.75) 60%, rgba(18,17,16,0.95) 100%); }
  }
  body.room .header { background: rgba(18, 17, 16, 0.6); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }

  /* 들어올 때 작품 → 문장 → 설명 순서로 천천히 떠오른다. */
  @keyframes rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
  /* 불이 켜지면서 작품이 어둠 속에서 드러난다 */
  @keyframes reveal { from { opacity: 0; } to { opacity: 1; } }
  .result-room .artwork-frame { animation: reveal 1.6s ease 0.3s both; }
  .result-room .result-layout > .stack > * { animation: rise 0.8s ease both; }
  .result-room .result-layout > .stack > :nth-child(1) { animation-delay: 1s; }
  .result-room .result-layout > .stack > :nth-child(2) { animation-delay: 1.2s; }
  .result-room .result-layout > .stack > :nth-child(3) { animation-delay: 1.4s; }
  .result-room .result-layout > .stack > :nth-child(4) { animation-delay: 1.55s; }
  .result-room .result-layout > .stack > :nth-child(n+5) { animation-delay: 1.7s; }
  @media (prefers-reduced-motion: reduce) {
    .result-room .artwork-frame, .result-room::before, .result-room .result-layout > .stack > * { animation: none; }
    .room-ambient { transition: none; }
  }

  /* 작품 설명판 */
  .label-meta { font-size: 13px; letter-spacing: 0.3px; }
  .track { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid ${r.accentSoft}; }
  .track-actions { flex-shrink: 0; display: flex; align-items: center; gap: 4px; }
  .record-link { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 14px; border-radius: 999px; font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap;
    color: ${r.text}; background: rgba(233, 225, 212, 0.08); border: 1px solid rgba(238, 231, 220, 0.22); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
  .track .record-link, .track .record-link:hover { color: ${r.text}; }
  .record-link:hover { background: rgba(233, 225, 212, 0.14); border-color: rgba(238, 231, 220, 0.35); }
  .heart { flex-shrink: 0; width: 48px; height: 48px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: transparent; cursor: pointer; }
  .heart svg { fill: none; stroke: ${r.accent}; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; transition: fill 0.2s ease, transform 0.2s ease; }
  .heart:hover svg { transform: scale(1.1); }
  .heart[aria-pressed='true'] svg { fill: ${r.accent}; }
  .heart:disabled { cursor: wait; opacity: 0.6; }
  .quote.museum-quote { font-size: 17px; font-weight: 400; line-height: 1.75; text-shadow: 0 2px 16px rgba(0, 0, 0, 0.35); }
  @media (min-width: 900px) { .quote.museum-quote { font-size: 24px; font-weight: 600; line-height: 1.65; } }
  .companion { margin: 0; font-size: 14px; line-height: 1.6; color: ${r.textMuted}; }
  .companion-label { color: ${r.accent}; opacity: 0.75; }
  .companion-dot { margin: 0 8px; opacity: 0.5; }
  .companion-name { color: ${r.text}; opacity: 0.85; }
  .tag-line { margin: 0; font-size: 14px; letter-spacing: 0.5px; color: ${r.accent}; opacity: 0.8; white-space: pre-wrap; }
  .source-line { font-size: 12px; color: ${r.textMuted}; opacity: 0.8; }
  /* 행동 버튼: 미색(아이보리) 단색. 공유는 채움, 저장은 은은한 반투명. 노란 테두리 없이. */
  .result-actions { display: flex; flex-direction: column; gap: 14px; margin-top: 4px; }
  .ivory-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  /* 반투명 유리 버튼: 그라데이션 없이 뒤의 잔광이 비쳐 주변 색과 자연스럽게 어울린다. */
  .ivory-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; padding: 0 16px; border: 0; border-radius: 6px;
    cursor: pointer; font-size: 15px; font-weight: 700; color: #1E1B18; background: rgba(238, 231, 220, 0.82);
    -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); transition: background 0.2s ease; }
  .ivory-btn:hover { background: rgba(238, 231, 220, 0.92); }
  .ivory-btn.soft { color: ${r.text}; background: rgba(238, 231, 220, 0.08); }
  .ivory-btn.soft:hover { background: rgba(238, 231, 220, 0.14); }
  .ivory-btn:disabled { opacity: 0.6; cursor: wait; transform: none; }
  .quiet-actions { display: flex; justify-content: center; gap: 4px 22px; flex-wrap: wrap; }
  .quiet, body.room a.quiet { display: inline-flex; align-items: center; gap: 6px; padding: 6px 2px; border: 0; background: none; cursor: pointer; font-size: 14px; color: ${r.textMuted}; text-decoration: none; transition: color 0.2s ease; }
  .quiet:hover, body.room a.quiet:hover { color: ${r.text}; }
  .quiet:disabled { opacity: 0.5; cursor: wait; }
  .my-sentence { margin: 0; font-size: 14px; line-height: 1.6; color: ${r.textMuted}; }
  .my-sentence span { display: block; font-size: 12px; letter-spacing: 2px; color: ${r.accent}; opacity: 0.8; margin-bottom: 2px; }

  .room-stage { position: relative; padding: 24px 0; }
  /* 모바일: 작품이 화면을 다 차지하지 않게 높이를 줄이고, 제목도 한 단계 작게 */
  @media (max-width: 899px) {
    .result-room .room-stage { padding: 12px 0 4px; }
    .result-room .artwork-frame img { max-height: 46vh; }
    .result-room .work-title { font-size: 19px; }
  }
  /* 천장 조명: 화면 맨 위에서 작품 쪽으로 떨어지는 빛. 화면 전체 층이라 가장자리가 생기지 않는다. */
  .result-room::before { content: ''; position: fixed; inset: 0; z-index: -1; pointer-events: none;
    background: radial-gradient(ellipse 60% 55% at 50% 0%, ${r.spot}, transparent 75%),
      radial-gradient(ellipse 50% 35% at 50% 35%, ${r.glow}, transparent 70%);
    animation: lights-on 1.8s ease-out both; }
  @media (min-width: 900px) {
    .result-room::before { background: radial-gradient(ellipse 35% 70% at 28% 0%, ${r.spot}, transparent 75%),
      radial-gradient(ellipse 30% 45% at 28% 50%, ${r.glow}, transparent 70%); }
  }
  @keyframes lights-on { 0% { opacity: 0; } 30% { opacity: 0.5; } 40% { opacity: 0.25; } 100% { opacity: 1; } }
  body.room .artwork-frame img { box-shadow: 0 24px 60px ${r.shadow}; }
  .result-room { isolation: isolate; }
  .eyebrow { display: flex; align-items: center; gap: 12px; font-size: 14px; font-weight: 700; letter-spacing: 3px; color: ${r.accent}; }
  .eyebrow::before { content: ''; width: 40px; height: 2px; background: ${r.accent}; }
  .plate { padding-top: 20px; border-top: 1px solid ${r.accentSoft}; }
  .qmark { color: ${r.accent}; }
  .interpretation { margin: 0; font-size: 17px; line-height: 1.8; color: ${r.textMuted}; }
  .action-links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding-top: 8px; border-top: 1px solid ${r.line}; }
  .action-links .btn { white-space: nowrap; padding: 0 4px; }
  @media (min-width: 900px) { .result-room .result-layout { align-items: center; min-height: calc(100vh - 160px); } }

  /* ── 입구(홈): 어두운 전시실 ── 천장 조명이 떨어지는 자리에서 문장을 쓴다. 결과 화면·스토리 카드와 같은 톤. */
  .lobby { position: relative; flex: 1; display: flex; flex-direction: column; background: #1F1B17; }
  body.room:has(.lobby), body.room:has(.lobby) .header { background: #1F1B17; }
  .gate { position: relative; flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 44px; overflow: hidden; isolation: isolate;
    min-height: max(560px, calc(100svh - 125px)); padding: 36px 0 96px; color: ${r.text};
    background: url(/home-bg.webp) center / cover no-repeat, #1F1B17; }
  @media (min-width: 900px) { .gate { min-height: max(520px, calc(100svh - 61px - 78px)); padding: 0 0 15svh; gap: 56px; } }
  /* 모바일: 세로 배경(위에 그림 세 점, 아래 웨인스코팅). 입력창은 그림 아래 빈 벽에 */
  @media (max-width: 899px) {
    .gate { justify-content: flex-start; padding-top: 37svh;
      background: url(/home-bg-m.webp) center top / cover no-repeat, #1F1B17; }
  }

  .gate-form { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 520px; margin: 0 auto; padding: 0 24px; }
  .gate-form .gate-label { font-family: ${theme.font.serif}; font-size: 18px; font-weight: 600; line-height: 1.45; color: ${r.text}; text-align: center; }
  @media (min-width: 900px) { .gate-form .gate-label { font-size: 22px; } }
  .gate-input { width: 100%; margin-top: 6px; border: 0; border-bottom: 1px solid rgba(238, 231, 220, 0.4); background: transparent; color: ${r.text};
    padding: 6px 2px; font-family: ${theme.font.serif}; font-size: 17px; line-height: 1.6; resize: none; text-align: center; }
  .gate-input { min-height: calc(1.6em + 12px); field-sizing: content; max-height: calc(1.6em * 4 + 12px); }
  @media (min-width: 900px) { .gate-input { font-size: 19px; } }
  .gate-input:focus { outline: none; border-bottom-color: ${r.accent}; }
  .gate-input::placeholder { color: ${r.textMuted}; opacity: 0.75; }
  .gate-form .field-help { color: ${r.textMuted}; }
  .gate-form .field-error { color: #F0A49A; }
  .gate-form .notice { background: ${r.surface}; border-color: ${r.line}; color: ${r.text}; }
  .gate-form .enter-btn { background: ${r.accent}; border-color: ${r.accent}; color: ${r.accentText}; border-radius: 999px; gap: 12px; }
  .gate-form .enter-btn:disabled { background: transparent; color: ${r.textMuted}; border-color: ${r.line}; filter: none; cursor: not-allowed; }
  .enter-arrow { display: inline-block; transition: transform 0.25s ease; }
  .enter-btn:not(:disabled):hover .enter-arrow { transform: translateX(6px); }

  /* 입장: 조명이 어두워지며 전시실로 */
  body::after { content: ''; position: fixed; inset: 0; z-index: 1000; pointer-events: none; background: ${r.bg}; opacity: 0; transition: opacity 0.55s ease; }
  body.entering::after { opacity: 1; }

  @media (prefers-reduced-motion: reduce) {
    body::after { transition: none; }
  }

  /* ── 전시관(갤러리·마이·협찬): 홈과 같은 벽 색, 위쪽에 전시실 사진을 어둡게 깔고 제목 ── */
  body.room:has(.hall), body.room:has(.hall) .header { background: ${r.wall}; }
  .hall { position: relative; isolation: isolate; color: ${r.text}; padding-top: 0; }
  .hall::before { content: ''; position: absolute; z-index: -1; top: 0; left: 50%; width: 100vw; transform: translateX(-50%); height: 300px; pointer-events: none;
    background: linear-gradient(to bottom, rgba(31, 27, 23, 0.35), rgba(31, 27, 23, 0.8) 60%, ${r.wall}), url(/home-bg-m.webp) center 18% / cover no-repeat; }
  @media (min-width: 900px) { .hall::before { height: 380px;
    background: linear-gradient(to bottom, rgba(31, 27, 23, 0.3), rgba(31, 27, 23, 0.78) 62%, ${r.wall}), url(/home-bg.webp) center 30% / cover no-repeat; } }
  .hall-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 64px 0 28px; margin-bottom: 8px; }
  @media (min-width: 900px) { .hall-head { padding: 104px 0 36px; } }
  .hall-head-text { display: flex; flex-direction: column; gap: 10px; }
  .hall-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: ${r.accent}; }
  .hall-eyebrow::before { content: ''; width: 28px; height: 1px; background: ${r.accent}; }
  .hall-title { margin: 0; font-family: ${theme.font.serif}; font-size: 28px; font-weight: 700; line-height: 1.3; color: ${r.text}; text-shadow: 0 2px 18px rgba(0, 0, 0, 0.5); }
  @media (min-width: 900px) { .hall-title { font-size: 36px; } }
  .hall-desc { margin: 0; font-size: 15px; color: ${r.textMuted}; }

  /* 넓은 화면에서는 전시관을 넓게 쓴다: 본문·머리글 모두 최대 1440px, 여백은 화면에 비례 */
  @media (min-width: 900px) {
    .page.wide.hall { max-width: 1440px; padding-left: clamp(24px, 4vw, 64px); padding-right: clamp(24px, 4vw, 64px); }
    body.room:has(.hall) .header-inner { max-width: 1440px; padding-left: clamp(24px, 4vw, 64px); padding-right: clamp(24px, 4vw, 64px); }
    .hall .grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
    .hall .list:has(.record) { display: grid; grid-template-columns: repeat(auto-fill, minmax(420px, 1fr)); }
    .hall .list .record { height: 100%; }
  }
  /* 탭: 밑줄형, 선택은 황동색 */
  .hall .tabs, .hall-tabs { display: flex; gap: 28px; border-bottom: 1px solid ${r.panelLine}; margin-bottom: 20px; overflow-x: auto; }
  .hall .tab { flex-shrink: 0; min-height: 46px; padding: 0 2px; color: ${r.textMuted}; border-bottom: 2px solid transparent; white-space: nowrap; }
  .hall .tab:hover { color: ${r.text}; }
  .hall .tab[aria-selected='true'] { color: ${r.accent}; border-color: ${r.accent}; font-weight: 700; }
  /* 감정 태그 칩: 테두리만, 선택은 황동 테두리·글자 */
  .hall .chip { background: transparent; border-color: ${r.panelLine}; color: ${r.textMuted}; }
  .hall .chip:hover { color: ${r.text}; border-color: ${r.accentSoft}; }
  .hall .chip[aria-pressed='true'] { background: rgba(242, 183, 64, 0.1); border-color: ${r.accent}; color: ${r.accent}; font-weight: 600; }

  /* 작품 타일: 벽에 걸린 그림처럼 테두리 없이 그림자, 아래 작은 설명판 */
  .hall .grid { gap: 36px 16px; }
  @media (min-width: 900px) { .hall .grid { gap: 52px 32px; } }
  .hall .tile { color: ${r.text}; gap: 10px; }
  .hall .tile-img { border-radius: 0; background: ${r.surface}; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.45), 0 16px 34px rgba(0, 0, 0, 0.5); transition: transform 0.3s ease, box-shadow 0.3s ease; }
  .hall .tile:hover .tile-img { transform: translateY(-4px); box-shadow: 0 2px 4px rgba(0, 0, 0, 0.45), 0 24px 46px rgba(0, 0, 0, 0.6), 0 -18px 60px -20px rgba(255, 226, 170, 0.25); }
  .hall .tile-title { margin-top: 6px; color: ${r.text}; }
  .hall .tile:hover .tile-title { color: ${r.accent}; }
  .hall .tile-artist { color: ${r.textMuted}; }

  /* 카드·목록 */
  .hall .card { background: ${r.panel}; border-color: ${r.panelLine}; color: ${r.text}; }
  .record { display: grid; grid-template-columns: 64px 1fr; gap: 18px; align-items: center; padding: 14px 18px 14px 14px; text-decoration: none; color: ${r.text};
    background: ${r.panel}; border: 1px solid ${r.panelLine}; border-radius: ${theme.radius.md}; transition: border-color 0.2s ease, background 0.2s ease; }
  body.room .record { color: ${r.text}; }
  .record-item { position: relative; }
  .record-item .record { padding-right: 84px; }
  .record-del { position: absolute; top: 50%; right: 14px; transform: translateY(-50%); min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid transparent; background: transparent; color: ${r.textMuted}; font-size: 13px; cursor: pointer; white-space: nowrap; }
  .record-del:hover { color: #F0A49A; border-color: rgba(240, 164, 154, 0.45); }
  .record-del:disabled { opacity: 0.5; cursor: wait; }
  @media (max-width: 599px) { .record-item .record { padding-right: 60px; } .record-del { right: 6px; } }
  .record:hover { border-color: ${r.accentSoft}; background: rgba(238, 231, 220, 0.06); }
  .record-img { width: 64px; aspect-ratio: 4 / 5; object-fit: cover; box-shadow: 0 6px 14px rgba(0, 0, 0, 0.5); }
  .record-text { font-family: ${theme.font.serif}; font-weight: 600; line-height: 1.5; }
  .record-meta { font-size: 13px; color: ${r.textMuted}; }
  .hall .status { background: transparent; border: 1px solid ${r.panelLine}; color: ${r.textMuted}; padding: 3px 12px; }
  .hall .status.approved { border-color: ${r.accent}; color: ${r.accent}; }
  .hall .status.rejected { color: #E0A59C; border-color: rgba(224, 165, 156, 0.4); }


  /* 월간 리캡. 모바일: 화면 가득, 첫 화면 감정 판 → 아래로 내리면 요약. PC: 왼쪽 감정 판(3:4) + 오른쪽 요약 */
  .recap-overlay { position: fixed; inset: 0; z-index: 1001; display: grid; place-items: center;
    background: rgba(10, 9, 8, 0.72); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); animation: recap-in 0.35s ease both; }
  @keyframes recap-in { from { opacity: 0; } to { opacity: 1; } }
  .recap-sheet { position: fixed; inset: 0; isolation: isolate; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scroll-snap-type: y mandatory; scrollbar-width: none; background: ${r.wall}; color: ${r.text}; }
  .recap-sheet:focus { outline: none; }
  .recap-sheet::-webkit-scrollbar { display: none; }
  .recap-glow { position: fixed; inset: -20%; z-index: -2; background-size: cover; background-position: center; filter: blur(70px) saturate(1.2); opacity: 0.45; pointer-events: none; }
  .recap-shade { position: fixed; inset: 0; z-index: -1; pointer-events: none;
    background: linear-gradient(to bottom, rgba(20, 17, 14, 0.15), rgba(31, 27, 23, 0.9) 22%, rgba(31, 27, 23, 0.94) 72%, rgba(20, 17, 14, 0.4)); }
  .recap-close { position: fixed; top: 16px; right: 16px; z-index: 5; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%;
    border: 1px solid rgba(238, 231, 220, 0.2); background: rgba(34, 30, 25, 0.5); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); cursor: pointer; }
  body.room .recap-close:focus-visible { outline: 2px solid rgba(238, 231, 220, 0.6); outline-offset: 2px; }
  .recap-close svg { width: 18px; height: 18px; fill: none; stroke: ${r.text}; stroke-width: 1.8; stroke-linecap: round; }

  /* 감정 판: 크기는 판 폭 기준(cqw) */
  .recap-hero { position: relative; container-type: inline-size; height: 100svh; min-height: 560px; scroll-snap-align: start; }
  .recap-month { position: absolute; left: 8.1cqw; top: 8.9cqw; margin: 0; font-family: 'DM Serif Display', ${theme.font.serif}; font-weight: 400;
    font-size: 13.9cqw; line-height: 0.9; letter-spacing: -0.2cqw; color: ${r.text}; }
  .recap-title { position: absolute; left: 8.1cqw; top: 25.5cqw; margin: 0; font-family: ${theme.font.serif}; font-weight: 400; font-size: 4.4cqw; color: #C9C0B4; }
  .recap-words { margin: 0; padding: 0; list-style: none; }
  .recap-words li { position: absolute; left: var(--l); top: var(--t); font-size: var(--s); font-family: ${theme.font.serif}; font-weight: 200; line-height: 1; white-space: nowrap; color: ${r.text}; }
  .recap-words li.first { color: ${r.accent}; letter-spacing: -0.5cqw; }
  .recap-foot { position: absolute; left: 8.1cqw; right: 8.1cqw; bottom: 24cqw; display: flex; justify-content: space-between; align-items: baseline; }
  .recap-logo { font-family: ${theme.font.serif}; font-weight: 700; letter-spacing: 0.9cqw; font-size: 3.1cqw; color: ${r.text}; }
  .recap-date { font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace; font-size: 2.6cqw; letter-spacing: 0.2cqw; color: ${r.textMuted}; }
  .recap-more { position: absolute; left: 0; right: 0; bottom: 3.5cqw; margin: 0; display: flex; flex-direction: column; align-items: center; gap: 2px;
    font-size: 13px; color: ${r.textMuted}; }
  .recap-more span { font-size: 16px; animation: recap-bob 1.8s ease-in-out infinite; }
  @keyframes recap-bob { 50% { transform: translateY(4px); } }

  /* 한 달 요약 */
  .recap-dash { display: flex; flex-direction: column; justify-content: center; gap: clamp(10px, 4.2svh, 46px); min-height: 100svh;
    padding: max(60px, 9svh) 24px max(20px, 4svh); scroll-snap-align: start; }
  .recap-dash-eyebrow { margin: 0; font-family: 'DM Serif Display', ${theme.font.serif}; font-size: 34px; color: ${r.text}; }
  .recap-lead { margin: 0; font-family: ${theme.font.serif}; font-weight: 400; font-size: clamp(16px, 2.2svh, 18px); line-height: 1.7; color: ${r.text}; }
  .recap-lead strong { color: ${r.accent}; font-weight: 600; white-space: nowrap; }
  .recap-sub a { white-space: nowrap; }
  .recap-stats { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0; border-top: 1px solid ${r.panelLine}; border-bottom: 1px solid ${r.panelLine}; }
  .recap-stats > div { padding: clamp(12px, 2.2svh, 20px) 0; }
  .recap-stats > div + div { padding-left: 16px; border-left: 1px solid ${r.panelLine}; }
  .recap-stats dt { font-size: 12px; color: ${r.textMuted}; }
  .recap-stats dd { margin: 6px 0 0; font-family: 'DM Serif Display', ${theme.font.serif}; font-size: clamp(28px, 4svh, 34px); line-height: 1; color: ${r.text}; }
  .recap-block { display: flex; flex-direction: column; gap: clamp(10px, 1.8svh, 16px); }
  .recap-label { margin: 0; font-size: 12px; font-weight: 600; letter-spacing: 1px; color: ${r.textMuted}; }
  /* 만난 작품: 모바일은 옆으로 넘기고(아래 흰 스크롤 막대), PC는 상자 안에서 아래로 스크롤 */
  .recap-strip { display: flex; flex-wrap: nowrap; align-items: flex-end; gap: 14px; margin: 0 -24px; padding: 6px 24px 18px; list-style: none;
    overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scroll-snap-type: x proximity; }
  @supports not selector(::-webkit-scrollbar) { .recap-strip { scrollbar-width: none; } }
  .recap-strip::-webkit-scrollbar { display: none; }
  .recap-scroll { position: relative; height: 3px; margin-top: -4px; border-radius: 2px; background: rgba(238, 231, 220, 0.14); }
  .recap-scroll i { position: absolute; top: 0; bottom: 0; border-radius: 2px; background: rgba(238, 231, 220, 0.8); }
  .recap-strip { scroll-padding-inline: 24px; }
  .recap-strip li { scroll-snap-align: start; }

  .recap-strip li { flex: none; }
  .recap-strip a { display: block; }
  .recap-piece { display: block; height: clamp(84px, 13.5svh, 128px); width: auto; max-width: 200px; object-fit: cover; box-shadow: 0 2px 3px rgba(0, 0, 0, 0.5), 0 12px 24px rgba(0, 0, 0, 0.55); transition: transform 0.25s ease; }
  .recap-strip li:nth-child(even) .recap-piece { height: clamp(68px, 11svh, 104px); }
  .recap-more-works { height: 72px; width: 56px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    border-radius: 6px; border: 1px solid rgba(238, 231, 220, 0.2); background: rgba(255, 255, 255, 0.05); color: ${r.text}; cursor: pointer;
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); transition: background 0.2s ease; }
  .recap-more-works span { font-size: 22px; line-height: 1; letter-spacing: 2px; }
  .recap-more-works small { font-size: 12px; color: ${r.textMuted}; }
  .recap-more-works:hover { background: rgba(255, 255, 255, 0.1); }
  .recap-strip a:hover .recap-piece { transform: translateY(-3px); }
  .recap-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .recap-bars { display: flex; flex-direction: column; gap: clamp(10px, 1.8svh, 16px); margin: 0; padding: 0; list-style: none; }
  .recap-bars li { display: grid; grid-template-columns: 64px 1fr; align-items: center; gap: 8px; font-family: ${theme.font.serif}; font-size: 15px; }
  .recap-bar { height: 4px; border-radius: 2px; background: rgba(238, 231, 220, 0.1); overflow: hidden; }
  .recap-bar i { display: block; height: 100%; border-radius: 2px; background: rgba(238, 231, 220, 0.75); }
  .recap-bars li:first-child .recap-bar i { background: ${r.accent}; }
  .recap-artist { margin: 0; font-family: ${theme.font.serif}; font-weight: 200; font-size: 24px; line-height: 1.25; color: ${r.accent}; word-break: keep-all; }
  .recap-sub { margin: 0; font-size: 12px; line-height: 1.6; color: ${r.textMuted}; }
  .recap-sub a.plain { color: ${r.text}; }

  /* 작은 휴대폰(세로 720px 이하): 요약이 한 화면에 들어가게 조금 줄인다 */
  @media (max-width: 899px) and (max-height: 720px) {
    .recap-dash { padding-top: 48px; gap: 10px; }
    .recap-dash-eyebrow { font-size: 30px; }
    .recap-lead { font-size: 15px; line-height: 1.6; }
    .recap-artist { font-size: 20px; }
    .recap-bars li { font-size: 14px; }
  }
  @media (min-width: 900px) {
    .recap-overlay { padding: 24px; }
    .recap-sheet { position: relative; inset: auto; overflow: hidden; scroll-snap-type: none; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); width: min(1240px, 100%); height: min(820px, calc(100svh - 48px));
      overflow: hidden; border-radius: 20px; border: 1px solid rgba(238, 231, 220, 0.12); box-shadow: 0 40px 120px rgba(0, 0, 0, 0.6); }
    .recap-glow, .recap-shade { position: absolute; }
    .recap-close { position: absolute; }
    .recap-hero { height: 100%; min-height: 0; border-right: 1px solid rgba(238, 231, 220, 0.1); }
    .recap-month { top: 9cqw; font-size: 12cqw; }
    .recap-title { top: 22.5cqw; font-size: 3.8cqw; }
    .recap-words li { left: var(--l2); top: var(--t2); font-size: var(--s2); }
    .recap-foot { bottom: 7cqw; }
    .recap-more { display: none; }
    .recap-dash { overflow: hidden; padding: 56px 56px 48px; gap: 30px; justify-content: center; }
    .recap-dash { min-height: 0; }
    .recap-dash-eyebrow { font-size: 38px; }
    .recap-lead { font-size: 21px; }
    .recap-stats > div { padding: 14px 0; } .recap-stats dd { font-size: 36px; }
    .recap-dash { padding: 56px 56px 48px; gap: 30px; } .recap-lead { line-height: 1.7; }
    .recap-block { gap: 14px; }
    .recap-bars { gap: 12px; } .recap-bars li { grid-template-columns: 76px 1fr; gap: 12px; font-size: 16px; }
    .recap-artist { font-size: 30px; } .recap-sub { font-size: 14px; }
    .recap-cols { grid-template-columns: 1.2fr 1fr; gap: 40px; }
    .recap-strip { flex-wrap: wrap; margin: 0; padding: 6px 16px 6px 2px; row-gap: 18px; max-height: 236px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }
    .recap-scroll { display: none; }
    .recap-strip::-webkit-scrollbar { display: block; width: 4px; }
    .recap-strip::-webkit-scrollbar-button { display: none; height: 0; }
    .recap-strip::-webkit-scrollbar-track { background: rgba(238, 231, 220, 0.12); border-radius: 2px; }
    .recap-strip::-webkit-scrollbar-thumb { background: rgba(238, 231, 220, 0.8); border-radius: 2px; }
    /* 크롬 121+는 scrollbar-color가 있으면 위 모양을 무시하므로, 위 모양을 못 쓰는 브라우저(파이어폭스)에만 준다 */
    @supports not selector(::-webkit-scrollbar) { .recap-strip { scrollbar-width: thin; scrollbar-color: rgba(238, 231, 220, 0.8) rgba(238, 231, 220, 0.12); } }
    .recap-piece { height: 100px; max-width: 168px; } .recap-strip li:nth-child(even) .recap-piece { height: 80px; }
    .recap-more-works { height: 80px; }
  }
  @media (prefers-reduced-motion: reduce) { .recap-overlay { animation: none; } .recap-more span { animation: none; } }
  .hall-actions { display: inline-flex; gap: 8px; flex-wrap: wrap; }
  @media (prefers-reduced-motion: reduce) { .recap-overlay { animation: none; } }

  /* 로그인·회원가입·404: 홈 전시실 사진을 화면 가득 깔고, 벽 위에 반투명 판 */
  .hall.auth-room { flex: 1; display: grid; place-items: center; min-height: max(560px, calc(100svh - 125px)); padding: 48px 20px 96px;
    background: linear-gradient(rgba(20, 17, 14, 0.55), rgba(20, 17, 14, 0.7)), url(/home-bg-m.webp) center top / cover no-repeat, ${r.wall}; }
  @media (min-width: 900px) { .hall.auth-room { min-height: max(600px, calc(100svh - 61px - 78px)); padding: 64px 24px;
    background: linear-gradient(rgba(20, 17, 14, 0.5), rgba(20, 17, 14, 0.66)), url(/home-bg.webp) center / cover no-repeat, ${r.wall}; } }
  .hall.auth-room::before { display: none; }
  .auth-panel { width: 100%; max-width: 420px; padding: 36px 28px; border: 1px solid ${r.panelLine}; border-radius: ${theme.radius.md};
    background: rgba(24, 21, 18, 0.78); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45); }
  .auth-panel.center { align-items: center; text-align: center; }
  .auth-panel .hall-title { font-size: 28px; }
  .auth-panel .muted, .hall .muted { color: ${r.textMuted}; }
  .hall a:not(.btn):not(.tile):not(.record):not(.back-link):not(.plain) { color: ${r.accent}; }


  /* 소셜 로그인 공통 */
  .social .social-buttons { display: flex; flex-direction: column; gap: 10px; }
  .social-btn { gap: 12px; }
  .or-divider { display: flex; align-items: center; gap: 14px; margin: 6px 0 4px; font-size: 13px; color: ${r.textMuted}; }
  .or-divider::before, .or-divider::after { content: ''; flex: 1; height: 1px; background: ${r.panelLine}; }
  /* 로그인: 반투명 판 + 탭 */
  .auth-panel.glass { max-width: 400px; gap: 18px; padding: 36px 32px 32px; border-radius: 22px; background: rgba(34, 30, 25, 0.5);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-color: rgba(238, 231, 220, 0.16); }
  .glass-logo { margin: 0; text-align: center; font-family: ${theme.font.serif}; font-weight: 700; letter-spacing: 8px; font-size: 22px; color: ${r.text}; }
  .glass-tabs { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid ${r.panelLine}; margin-bottom: 6px; }
  .glass-tabs > * { padding: 12px 0 14px; text-align: center; font-size: 19px; text-decoration: none; }
  .glass-tabs span { color: ${r.text}; border-bottom: 2px solid ${r.text}; margin-bottom: -1px; }
  .hall .glass-tabs a:not(.btn) { color: ${r.textMuted}; }
  .hall .glass-tabs a:not(.btn):hover { color: ${r.text}; }
  .glass .field label { color: ${r.text}; font-size: 15px; }
  .icon-input { position: relative; display: block; }
  .icon-input > svg { position: absolute; left: 16px; top: 50%; width: 20px; height: 20px; transform: translateY(-50%); fill: none; stroke: ${r.textMuted}; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
  .hall .glass .input { padding-left: 48px; border-radius: 12px; background: rgba(255, 255, 255, 0.03); }
  .icon-input .eye { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); width: 40px; height: 40px; border: 0; background: transparent; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
  .icon-input .eye svg { width: 20px; height: 20px; fill: none; stroke: ${r.textMuted}; stroke-width: 1.5; stroke-linecap: round; }
  .glass-submit { margin-top: 6px; min-height: 54px; border: 0; border-radius: 12px; background: #E9E1D4; color: #1F1B17; font-size: 17px; font-weight: 600; cursor: pointer; transition: background 0.2s ease; }
  .glass-submit:hover { background: #F3ECE1; }
  .glass-submit:disabled { opacity: 0.6; cursor: not-allowed; }
  body.room .hall .glass .social-btn, body.room .hall .glass .social-btn:hover { color: ${r.text}; }
  .hall .glass .social-btn { background: transparent; border-color: rgba(238, 231, 220, 0.18); color: ${r.text}; border-radius: 12px; font-weight: 500; }
  .hall .glass .social-btn:hover { background: rgba(255, 255, 255, 0.04); color: ${r.text}; }
  .glass-foot { margin: 8px 0 0; text-align: center; font-size: 15px; color: ${r.textMuted}; }
  .hall .glass-foot a:not(.btn) { margin-left: 6px; color: ${r.text}; font-weight: 600; text-decoration: none; }


  /* 협찬 심사: 로그인과 같은 반투명 블러 판 */
  .glass-seg { display: inline-flex; align-self: flex-start; gap: 4px; padding: 5px; border-radius: 14px; border: 1px solid rgba(238, 231, 220, 0.16);
    background: rgba(34, 30, 25, 0.5); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .glass-seg button { min-height: 40px; padding: 0 20px; border: 0; border-radius: 10px; background: transparent; color: ${r.textMuted}; font-size: 15px; cursor: pointer; transition: background 0.2s ease, color 0.2s ease; }
  .glass-seg button:hover { color: ${r.text}; }
  .glass-seg button[aria-pressed='true'] { background: #E9E1D4; color: #1F1B17; font-weight: 600; }
  .glass-card { border-radius: 20px; border: 1px solid rgba(238, 231, 220, 0.16); background: rgba(34, 30, 25, 0.5);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
  .glass-card.review { display: grid; grid-template-columns: minmax(96px, 160px) 1fr; gap: 24px; padding: 20px; }
  @media (max-width: 599px) { .glass-card.review { grid-template-columns: 88px 1fr; gap: 16px; padding: 16px; } .review-actions .glass-btn { min-width: 0; flex: 1; } }
  .review-img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 10px; background: rgba(255, 255, 255, 0.04); box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45); }
  .review-title { font-family: ${theme.font.serif}; font-size: 20px; color: ${r.text}; }
  .review-desc { margin: 4px 0 0; color: ${r.text}; line-height: 1.6; }
  .review-meta { font-size: 13px; color: ${r.textMuted}; }
  .review-tags { display: flex; flex-wrap: wrap; gap: 4px 10px; margin: 2px 0 0; font-size: 14px; color: #FFFFFF; }
  .review-bio { margin: 0; font-size: 14px; line-height: 1.6; color: ${r.textMuted}; }
  .review-bio span { margin-right: 8px; font-size: 12px; color: ${r.text}; }
  .hall a.review-link { color: ${r.text}; text-decoration: underline; text-underline-offset: 3px; }
  .review-actions { display: flex; gap: 10px; margin-top: 12px; }
  .glass-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 96px; padding: 0 22px; border-radius: 12px;
    border: 0; background: #E9E1D4; color: #1F1B17; font-size: 15px; font-weight: 600; text-decoration: none; cursor: pointer; transition: background 0.2s ease; }
  .glass-btn:hover { background: #F3ECE1; }
  .glass-btn.ghost { background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(238, 231, 220, 0.2); color: ${r.text}; font-weight: 500;
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .hall-head .glass-btn { min-height: 40px; min-width: 0; padding: 0 18px; font-size: 14px; font-weight: 600; }
  .auth-panel.glass.center { align-items: center; text-align: center; }
  .glass-btn.ghost:hover { background: rgba(255, 255, 255, 0.07); }
  .hall a.glass-btn { color: ${r.text}; }
  .glass-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .review-badge { align-self: flex-start; margin-top: 12px; padding: 6px 14px; border-radius: 10px; font-size: 13px; border: 1px solid rgba(238, 231, 220, 0.18); color: ${r.textMuted}; }
  .review-badge.approved { color: #E9E1D4; background: rgba(233, 225, 212, 0.1); }

  /* 404: 로그인과 같은 반투명 블러 판 */
  .auth-panel.nf { align-items: center; text-align: center; gap: 14px; padding: 44px 32px 36px; }
  .nf-code { margin: 0; font-family: ${theme.font.serif}; font-size: 88px; font-weight: 400; line-height: 1; letter-spacing: 6px; color: ${r.text}; opacity: 0.9; }
  .nf-title { margin: 6px 0 0; font-family: ${theme.font.serif}; font-size: 24px; font-weight: 600; color: ${r.text}; }
  .nf-desc { margin: 0; font-size: 15px; color: ${r.textMuted}; }
  .nf-actions { display: flex; gap: 10px; width: 100%; margin-top: 18px; }
  .nf-actions .glass-btn { flex: 1; min-width: 0; }
  .hall a.glass-btn:not(.ghost) { color: #1F1B17; }

  /* 머리글 로그인 버튼: 로그인 판과 같은 반투명 블러 */
  .login-pill { display: inline-flex; align-items: center; min-height: 36px; padding: 0 18px; border-radius: 10px; font-size: 14px; font-weight: 600; text-decoration: none;
    color: ${r.text}; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(238, 231, 220, 0.2); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    transition: background 0.2s ease, border-color 0.2s ease; }
  .login-pill:hover { background: rgba(233, 225, 212, 0.14); border-color: rgba(238, 231, 220, 0.35); }
  body.room .header .login-pill, body.room .header .login-pill:hover { color: ${r.text}; }
  .topnav a.login-pill { padding: 0 18px; min-height: 36px; margin-left: 4px; }

  /* 협찬 신청(시안): 블러 판 섹션 + 오른쪽 미리보기 */
  .sponsor-layout { display: grid; gap: 28px; align-items: start; }
  .sponsor-layout.single { max-width: 860px; }
  .sponsor-form { gap: 18px; }
  .sp-section { display: flex; flex-direction: column; gap: 18px; margin: 0; padding: 26px 24px; min-width: 0; }
  @media (min-width: 900px) { .sp-section { padding: 30px 32px; } }
  .sp-legend { float: left; width: 100%; display: flex; align-items: baseline; gap: 12px; padding: 0; margin: 0 0 2px;
    font-family: ${theme.font.serif}; font-size: 20px; font-weight: 600; color: ${r.text}; }
  .sp-legend span { font-family: 'DM Serif Display', ${theme.font.serif}; font-size: 16px; font-weight: 400; color: ${r.accent}; }
  .sp-legend + * { clear: both; }
  .sp-grid { display: grid; gap: 18px; }
  @media (min-width: 700px) { .sp-grid { grid-template-columns: 1fr 1fr; } .sp-grid.three { grid-template-columns: 1fr 1fr 1fr; } }
  .hall .sp-section .field label, .sp-label { display: flex; align-items: baseline; gap: 6px; font-size: 14px; color: ${r.text}; }
  .sp-section em { font-style: normal; font-size: 11px; color: ${r.accent}; }
  .sp-label small { margin-left: auto; font-size: 12px; color: ${r.textMuted}; }
  .sp-hint { font-size: 12px; color: ${r.textMuted}; }
  .hall .sp-section .input, .hall .sp-section .textarea { border-radius: 12px; background: rgba(255, 255, 255, 0.03); border-color: rgba(238, 231, 220, 0.16); }
  .sp-tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .sp-tag { min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(238, 231, 220, 0.16); background: rgba(255, 255, 255, 0.03);
    color: ${r.textMuted}; font-size: 14px; cursor: pointer; transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
  .sp-tag:hover:not(:disabled) { color: ${r.text}; border-color: rgba(238, 231, 220, 0.35); }
  .sp-tag[aria-pressed='true'] { background: #E9E1D4; border-color: #E9E1D4; color: #1F1B17; font-weight: 600; }
  .sp-tag:disabled { opacity: 0.35; cursor: not-allowed; }
  .sp-consent { display: flex; flex-direction: column; gap: 14px; padding: 22px 24px; }
  .sp-consent label { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; line-height: 1.6; color: ${r.text}; cursor: pointer; }
  .sp-consent input { width: 20px; height: 20px; margin: 2px 0 0; flex-shrink: 0; accent-color: #E9E1D4; }
  .sp-submit { min-height: 54px; font-size: 16px; }

  /* 위기 신호 문장: 해석 아래 조용히 도움받을 곳(만든 사람 화면에만) */
  body.room .support-note { margin-top: 4px; padding-top: 14px; border-top: 1px solid ${r.panelLine}; color: ${r.textMuted}; font-size: 14px; line-height: 1.6; }
  body.room .support-list a { color: ${r.text}; }
  body.room .support-list .muted { color: ${r.textMuted}; }
  /* 작품 상세: 갤러리에서 이어지는 전시 벽 */
  .hall.detail { padding-top: 32px; }
  .museum-name { margin: 4px 0 0; font-family: ${theme.font.serif}; font-size: 20px; font-weight: 600; letter-spacing: 0.3px; color: #FFFFFF; }
  .detail-link { align-self: flex-start; display: inline-flex; align-items: center; gap: 12px; margin-top: 12px;
    font-size: 17px; font-weight: 600; letter-spacing: 0.2px; color: ${r.text}; text-decoration: none; transition: color 0.2s ease; }
  .detail-link span[aria-hidden] { color: ${r.accent}; transition: transform 0.25s ease; }
  .detail-link:hover { color: ${r.accent}; }
  .detail-tags { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 0; font-size: 15px; color: #FFFFFF; }
  .title-row { display: flex; align-items: center; gap: 4px; }
  .title-row .heart { width: 44px; height: 44px; margin-right: -10px; }
  .detail-link:hover span[aria-hidden] { transform: translateX(6px); }
  .hall a.detail-link, .result-room a.detail-link { color: ${r.text}; }
  .result-room .track .detail-link { margin-top: 6px; font-size: 14px; }
  .hall a.detail-link:hover, .result-room a.detail-link:hover { color: ${r.accent}; }
  .back-link { display: inline-block; margin-bottom: 24px; font-size: 14px; color: ${r.textMuted}; text-decoration: none; }
  .back-link:hover { color: ${r.accent}; }
  .hall.detail .artwork-frame img { box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5), 0 30px 70px rgba(0, 0, 0, 0.6); }
  .hall.detail .work-title { font-family: ${theme.font.serif}; color: ${r.text}; }
  @media (min-width: 900px) { .hall.detail .result-layout { align-items: center; min-height: calc(100svh - 220px); } .hall.detail .work-title { font-size: 34px !important; } }

  /* 관리자 표 */
  .hall table { color: ${r.text}; }
  .user-table td { vertical-align: middle; }
  /* 내 정보: PC는 왼쪽 계정·오른쪽 문의하기, 모바일은 위아래 */
  .account-grid { display: grid; gap: 28px; }
  @media (min-width: 900px) { .account-grid { grid-template-columns: minmax(0, 480px) minmax(0, 480px); gap: 28px 48px; align-items: start; }
    .account-grid .account-name { grid-column: 1 / -1; } }
  .inquiry-input { min-height: calc(1.6em * 3 + 24px); max-height: calc(1.6em * 6 + 24px); field-sizing: content; resize: vertical; line-height: 1.6; }
  .inquiry-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 13px; }
  .inquiry-foot .field-error { margin: 0; }
  /* 관리자 표: 모바일에서는 한 줄을 카드처럼 세로로 쌓는다 */
  @media (max-width: 699px) {
    .stack-table thead { display: none; }
    .stack-table, .stack-table tbody, .stack-table tr, .stack-table td { display: block; width: 100%; }
    .stack-table tr { padding: 14px 0; border-bottom: 1px solid ${r.line}; }
    .stack-table td { border: 0 !important; padding: 3px 0 !important; font-size: 14px; }
    .stack-table td[data-label]::before { content: attr(data-label); display: inline-block; min-width: 72px; margin-right: 8px; font-size: 12px; color: ${r.textMuted}; }
    .stack-table td:last-child { padding-top: 10px !important; }
  }
  /* 관리자 문의 목록 */
  .inquiry-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
  .inquiry-item { display: grid; gap: 8px; padding: 16px; border-radius: 12px; border: 1px solid ${r.line}; background: rgba(255, 255, 255, 0.03); }
  .inquiry-item p { margin: 0; white-space: pre-wrap; word-break: break-word; line-height: 1.6; }
  .inquiry-item.done { opacity: 0.6; }
  .inquiry-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; font-size: 13px; color: ${r.textMuted}; }
  .inquiry-meta .glass-btn { margin-left: auto; }
  .user-name { display: block; font-weight: 600; }
  .user-uuid { display: block; margin-top: 2px; font-size: 12px; color: ${r.textMuted}; word-break: break-all; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
  .role-badge { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 12px; border: 1px solid rgba(238, 231, 220, 0.25); color: ${r.textMuted}; }
  .role-badge.admin { color: ${r.accent}; border-color: ${r.accentSoft}; }
  .hall th { color: ${r.textMuted}; font-weight: 600; font-size: 13px; }
  .hall th, .hall td { border-bottom-color: ${r.panelLine}; }
  .hall select { background: rgba(0, 0, 0, 0.25); border: 1px solid ${r.panelLine}; color: ${r.text}; border-radius: ${theme.radius.sm}; padding: 6px 8px; }
  .hall .h2 { color: ${r.text}; }
  /* 입력 폼(협찬·내 정보) */
  .hall .field label { color: ${r.textMuted}; }
  .hall select option { background: ${r.surface}; }
  .hall .input, .hall .textarea { background: rgba(0, 0, 0, 0.22); border-color: ${r.panelLine}; color: ${r.text}; }
  .hall .input::placeholder, .hall .textarea::placeholder { color: ${r.textMuted}; opacity: 0.6; }
  .hall .input:focus, .hall .textarea:focus { border-color: ${r.accent}; box-shadow: 0 0 0 3px rgba(242, 183, 64, 0.15); }
  .hall .field-error { color: #F0A49A; }
  .hall .notice { background: ${r.panel}; border: 1px solid ${r.panelLine}; color: ${r.text}; }
  .hall input[type='checkbox'] { accent-color: ${r.accent}; }
  .hall-form { max-width: 560px; }
  .hall .btn.danger { background: #9B2C2C; border-color: #9B2C2C; color: #fff; }
  .hall .btn:disabled { background: transparent; border-color: ${r.panelLine}; color: ${r.textMuted}; opacity: 1; }

  .spinner { width: 28px; height: 28px; border: 3px solid ${c.line}; border-top-color: ${c.accent}; border-radius: 50%; animation: spin 0.9s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .spinner { animation-duration: 3s; } }
  .center { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 48px 0; text-align: center; }
`;

export default function GlobalStyles() {
  return <Global styles={styles} />;
}
