// 전시실 바닥의 관람 차단봉: 황동 기둥 세 개와 늘어진 벨벳 줄. 장식이라 화면 읽기 프로그램에는 숨긴다.
const POSTS = [70, 300, 530];

function Post({ x }: { x: number }) {
  return (
    <g>
      {/* 바닥 그림자 */}
      <ellipse cx={x} cy="214" rx="46" ry="9" fill="url(#st-floor)" />
      {/* 받침: 두 단 */}
      <ellipse cx={x} cy="206" rx="34" ry="8" fill="url(#st-brass-dark)" />
      <path d={`M${x - 34} 206 Q${x - 33} 196 ${x - 24} 193 L${x + 24} 193 Q${x + 33} 196 ${x + 34} 206 Z`} fill="url(#st-brass)" />
      <ellipse cx={x} cy="193" rx="24" ry="5.5" fill="url(#st-brass-top)" />
      <path d={`M${x - 12} 193 Q${x - 10} 184 ${x - 6} 182 L${x + 6} 182 Q${x + 10} 184 ${x + 12} 193 Z`} fill="url(#st-brass)" />
      {/* 기둥 */}
      <rect x={x - 5.5} y="58" width="11" height="126" rx="2" fill="url(#st-brass)" />
      <rect x={x - 2.2} y="60" width="2.2" height="122" fill="rgba(255,240,205,0.55)" />
      {/* 줄 거는 고리 링 */}
      <rect x={x - 8} y="66" width="16" height="7" rx="2" fill="url(#st-brass)" />
      <rect x={x - 7.5} y="98" width="15" height="5" rx="2" fill="url(#st-brass)" />
      {/* 꼭대기 공 */}
      <rect x={x - 7} y="50" width="14" height="9" rx="2" fill="url(#st-brass)" />
      <circle cx={x} cy="40" r="12" fill="url(#st-ball)" />
    </g>
  );
}

function Rope({ x1, x2 }: { x1: number; x2: number }) {
  const d = `M${x1 + 8} 72 C${x1 + 60} 132 ${x2 - 60} 132 ${x2 - 8} 72`;
  return (
    <g>
      {/* 줄 그림자 → 본체 → 윗면 광택 → 꼬임 무늬 */}
      <path d={d} transform="translate(0 5)" fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="11" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#5a0f16" strokeWidth="11" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#9b2630" strokeWidth="6" strokeLinecap="round" transform="translate(0 -1.5)" />
      <path d={d} fill="none" stroke="rgba(255,170,170,0.35)" strokeWidth="1.6" strokeLinecap="round" transform="translate(0 -3.2)" />
      <path d={d} fill="none" stroke="rgba(40,0,6,0.55)" strokeWidth="11" strokeDasharray="2.5 5" strokeLinecap="butt" />
      {/* 끝 고리(황동 캡) */}
      <circle cx={x1 + 10} cy="74" r="6" fill="url(#st-brass)" />
      <circle cx={x2 - 10} cy="74" r="6" fill="url(#st-brass)" />
    </g>
  );
}

export default function Stanchions() {
  return (
    <svg className="stanchions" viewBox="0 0 600 224" aria-hidden="true">
      <defs>
        <linearGradient id="st-brass" x1="0" x2="1">
          <stop offset="0" stopColor="#4a3516" />
          <stop offset="0.28" stopColor="#b88c45" />
          <stop offset="0.42" stopColor="#f3d79a" />
          <stop offset="0.55" stopColor="#c99a50" />
          <stop offset="1" stopColor="#3d2b12" />
        </linearGradient>
        <linearGradient id="st-brass-dark" x1="0" x2="1">
          <stop offset="0" stopColor="#2e210d" /><stop offset="0.45" stopColor="#8a6a34" /><stop offset="1" stopColor="#261b0b" />
        </linearGradient>
        <radialGradient id="st-brass-top" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#f6dfa8" /><stop offset="0.6" stopColor="#b48843" /><stop offset="1" stopColor="#5b431d" />
        </radialGradient>
        <radialGradient id="st-ball" cx="0.36" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#fff3d2" /><stop offset="0.25" stopColor="#ebc883" /><stop offset="0.7" stopColor="#8f6a30" /><stop offset="1" stopColor="#3b2a10" />
        </radialGradient>
        <radialGradient id="st-floor">
          <stop offset="0" stopColor="rgba(0,0,0,0.6)" /><stop offset="1" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>
      <Rope x1={POSTS[0]!} x2={POSTS[1]!} />
      <Rope x1={POSTS[1]!} x2={POSTS[2]!} />
      {POSTS.map((x) => <Post key={x} x={x} />)}
    </svg>
  );
}
