# ARTMO · 기분 한 문장을 명화로

**ARTMO(Art + Emotion)** 는 지금 기분을 한 문장으로 쓰면, 그 마음과 닮은 퍼블릭 도메인 명화 한 점과 짧은 해석을 보여 주고 인스타 스토리 크기 카드로 공유하게 해 주는 웹 서비스입니다.

- **서비스:** https://artmo-client.vercel.app
- **클라이언트(이 저장소):** React 19 · Vite 7 · TypeScript, Vercel 배포
- **서버:** [jyc-521/artmo-server](https://github.com/jyc-521/artmo-server) — Express 5 · TypeScript · Supabase · Gemini, Render 배포

| 홈 (PC) | 홈 (모바일) |
| --- | --- |
| <img src="docs/images/home.jpg" alt="PC 홈 화면: 어두운 전시실 사진 위 가운데에 기분 입력 칸" width="560"> | <img src="docs/images/home-mobile.jpg" alt="모바일 홈 화면" width="200"> |

| 결과 화면 | 공유 카드 (1080×1920) |
| --- | --- |
| <img src="docs/images/result.jpg" alt="실제 결과: 도비니 「Boats on the Seacoast at Etaples」, 해석, 감정 태그, 이미지 저장·스토리 공유 버튼" width="560"> | <img src="docs/images/share-card.jpg" alt="같은 결과로 만든 스토리 공유 카드" width="200"> |

위 결과는 2026-12-06 실제 사이트에 “지금 나는 마치 수평선 한가운데 서 있는 고독한 사람이 된 것 같아”를 넣어 받은 것입니다.

## 왜 만들었나

20대는 감정을 SNS에 자주 드러내지만 표현 방식은 글이나 이모지 정도로 단조롭습니다. 비슷한 서비스는 정해진 감정 몇 개 중에서 고르는 작품 검색에 가깝습니다. ARTMO는 **내 말투 그대로 쓴 문장**을 받아, 말하는 사람의 상태를 읽고 어울리는 명화와 해석을 건넨 뒤 **바로 공유할 수 있는 카드**로 만들어 줍니다.

## 주요 기능

| 기능 | 내용 | 로그인 |
| --- | --- | --- |
| 기분 쓰기 | 5–100자 한 문장. 너무 모호하면 힌트를 주고 다시 쓰게 함. 횟수 제한 없음 | 필요 없음 |
| 추천 결과 | 작품 1점, 큰따옴표 해석(1–2문장), 감정 태그, “지금 같이 있으면 좋은 사람”, 작품 상세보기 | 필요 없음 |
| 공유 카드 | 1080×1920 PNG. 기기 공유가 되면 바로 공유, 아니면 저장. **내가 쓴 문장은 카드에 넣지 않음** | 필요 없음 |
| 갤러리 | 685점, 감정 태그 필터, 인기 작품(공유·저장 순), 작품 상세(미술관 원본 링크) | 필요 없음 |
| 마이페이지 | 추천 기록(삭제 가능), 저장한 작품, 협찬 신청 상태, 월간 리캡(지난달 감정 돌아보기) | 필요 |
| 내 정보 | 로그아웃, 문의하기, **회원 탈퇴(계정과 기록을 실제로 삭제)** | 필요 |
| 작품 협찬 | 작가가 자기 작품을 신청(필수 동의·선택 동의 분리) → 관리자 승인 시 갤러리에 추가 | 필요 |
| 관리자 | 사용자 역할 관리(UUID 확인 후 변경), 문의 확인·처리, 작품 숨기기, 협찬 심사. 모바일 지원 | 관리자 |
| 정책 페이지 | 이용약관 · 개인정보처리방침 · 작품 출처 (푸터에서 연결) | 필요 없음 |

<img src="docs/images/mypage.jpg" alt="마이페이지 내 정보: 로그아웃, 회원 탈퇴, 문의하기" width="760">

## 화면 경로

| 경로 | 화면 | 접근 |
| --- | --- | --- |
| `/` | 기분 문장 입력 · 힌트 | 공개 |
| `/result/:id` | 추천 결과 · 카드 저장·공유 · 링크 복사 · 나의 기록 · 저장 | 공개 (기록·저장은 로그인) |
| `/artworks` · `/popular` | 갤러리 (전체·인기, 감정 태그 필터) | 공개 |
| `/artworks/:id` | 작품 상세 · 저장 · 미술관 원본 링크 | 공개 (저장은 로그인) |
| `/login` · `/register` | 이메일 · Google · 네이버 로그인 | 공개 |
| `/me` | 추천 기록 · 저장 작품 · 협찬 신청 · 내 정보(문의·탈퇴) · 월간 리캡 | 로그인 |
| `/sponsor` | 작품 협찬 신청 | 로그인 |
| `/admin` · `/admin/sponsorships` | 사용자 역할 · 문의 · 작품 관리 · 협찬 심사 | 관리자 |
| `/terms.html` · `/privacy.html` · `/sources.html` | 이용약관 · 개인정보처리방침 · 작품 출처 | 공개 |

## 구조

```mermaid
flowchart LR
  B["브라우저<br/>React · Vite (Vercel)"] -->|"HTTPS + Bearer 토큰"| S["Express API<br/>(Render, 미국 오레곤)"]
  B -->|"로그인(PKCE)"| A["Supabase Auth"]
  S --> D[("Supabase PostgreSQL<br/>6개 표 · RLS")]
  S --> G["Gemini API<br/>감정 분석 · 작품 선택 · 해석"]
  M["메트로폴리탄 미술관 API"] -.->|"수집 스크립트로 미리 저장"| D
```

- 화면은 상태를 보여 줄 뿐이고, 로그인 여부·권한은 **서버의 401·403**이 결정합니다. 로그인 상태도 SDK 세션만 믿지 않고 `GET /api/auth/me` 결과로 정합니다.
- Gemini는 반드시 서버를 거칩니다. 브라우저에는 AI 키가 없습니다.

## 클라이언트 쪽 보안

| 항목 | 처리 |
| --- | --- |
| 환경 변수 | `VITE_*`에는 공개 값만(`VITE_API_BASE_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`). AI·DB 관리자 키는 클라이언트 코드·테스트·`.env.example` 어디에도 없음 |
| 요청 | 공개 요청 `publicApi`, 로그인 요청 `authApi`(Bearer 자동 첨부), `withCredentials: false` |
| OAuth | 해시 없는 `/auth/callback`, `flowType: 'pkce'`, 코드 교환은 한 번만(`useRef`) |
| 출력 | 사용자 문장·AI 해석·협찬 설명은 JSX 텍스트로만 출력, `dangerouslySetInnerHTML` 사용 안 함 |
| 개인정보 | 기분 문장은 `localStorage`나 주소창에 저장하지 않음. 공유 링크에는 추천 ID만. 내가 쓴 문장은 본인에게만 표시 |
| 계정 전환 | 로그아웃·계정 전환 시 `queryClient.clear()`로 이전 사용자 데이터 제거 |
| 도구 설정 | `.claude/settings.json`(권한·훅), `.geminiignore`로 AI 도구가 `.env`를 읽지 못하게 막음 |

## 로컬 실행

1. `.env.example`을 복사해 `.env.local`로 저장하고 값을 채운다.
   - `VITE_API_BASE_URL`: 서버 주소 (`/api`를 붙이지 않는다)
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabase › Project Settings › API Keys
2. 실행

```bash
npm ci
npm run dev      # http://localhost:5173
```

## 검사

```bash
npm run typecheck
npm run lint
npm test         # OAuth 콜백 · 공유 카드
npm run build
node .agents/skills/client-page-feature/scripts/check-client-safety.mjs   # 안전 점검 10항목
```

## Vercel 배포

- New Project › 이 저장소 › Framework: Vite (자동). `vercel.json`이 모든 경로를 `index.html`로 보낸다.
- Environment Variables에 `.env.local`의 세 값을 **Config 타입**으로 입력 (`VITE_API_BASE_URL`은 Render 서버 주소)
- 배포 후 Supabase › Authentication › URL Configuration에 Vercel 주소와 `https://<주소>/auth/callback` 추가
- 서버(Render)의 `CLIENT_URL`에도 Vercel 주소 추가

## 작품 출처

미술관 작품은 모두 [메트로폴리탄 미술관 Open Access](https://www.metmuseum.org/hubs/open-access)의 퍼블릭 도메인(CC0) 작품입니다. 감정 태그와 해석은 AI가 만든 참고 글이며 미술관의 공식 설명이 아닙니다. 자세한 내용은 사이트의 [작품 출처](https://artmo-client.vercel.app/sources.html) 페이지를 보세요.
