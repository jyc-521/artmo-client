import { useCallback, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { recommendationService } from '../services/recommendationApi';
import { artworkService } from '../services/artworkApi';
import { sponsorshipService } from '../services/sponsorshipApi';
import { authService } from '../services/authApi';
import { useAuth } from '../contexts/AuthContext';
import ArtworkTile from '../components/ArtworkTile';
import ArtworkImage from '../components/ArtworkImage';
import Loading from '../components/Loading';
import { messageOf, statusOf } from '../utils/errorMessage';
import { inquiryService } from '../services/inquiryApi';
import HallHeader from '../components/HallHeader';
import { useRoom } from '../hooks/useRoom';
import Recap from '../components/Recap';
import { monthRecap, recapMonth, RECAP_MIN } from '../utils/recap';

const TABS = [
  { key: 'history', label: '추천 기록' },
  { key: 'saved', label: '저장한 작품' },
  { key: 'sponsor', label: '협찬 신청' },
  { key: 'account', label: '내 정보' },
] as const;
type Tab = (typeof TABS)[number]['key'];
const RECAP_SEEN = 'artmo-recap-seen';
const recapKey = () => { const d = recapMonth(); return `${d.getFullYear()}-${d.getMonth() + 1}`; };

const STATUS = { pending: '심사 중', approved: '승인됨', rejected: '거절됨' } as const;

export default function MyPage() {
  const [params, setParams] = useSearchParams();
  const tab = (TABS.find((t) => t.key === params.get('tab'))?.key ?? 'history') as Tab;
  const { user } = useAuth();
  useRoom();
  // 지난달 리캡: 마이페이지에 들어오면 먼저 열리고, 닫으면 평소 마이페이지. 위쪽 버튼으로 다시 열 수 있다.
  const recs = useQuery({ queryKey: ['my-recommendations'], queryFn: recommendationService.mine });
  const recap = useMemo(() => monthRecap(recs.data), [recs.data]);
  const savedQ = useQuery({ queryKey: ['saved'], queryFn: artworkService.saved });
  const [recapOpen, setRecapOpen] = useState(() => sessionStorage.getItem(RECAP_SEEN) !== recapKey());
  const closeRecap = useCallback(() => {
    setRecapOpen(false);
    try { sessionStorage.setItem(RECAP_SEEN, recapKey()); } catch { /* 저장 못 해도 괜찮다 */ }
  }, []);
  return (
    <section className="page wide hall stack">
      <HallHeader title={`${user?.name ?? ''}님의 ARTMO`}
        action={<span className="hall-actions">
          {recap.size >= RECAP_MIN && <button type="button" className="glass-btn ghost" onClick={() => setRecapOpen(true)}>{recap.month} 리캡</button>}
          <Link to="/" className="glass-btn ghost plain">새 기분 쓰기</Link>
        </span>} />
      {recapOpen && recap.size >= RECAP_MIN && (
        <Recap data={recap} name={user?.name ?? ''} saved={savedQ.data?.length} onClose={closeRecap}
          onSeeAll={() => { closeRecap(); setParams({ tab: 'history' }, { replace: true }); }} />
      )}
      <div className="hall-tabs" role="tablist" aria-label="마이페이지 메뉴">
        {TABS.map((t) => (
          <button key={t.key} type="button" role="tab" className="tab" aria-selected={tab === t.key}
            onClick={() => setParams({ tab: t.key }, { replace: true })}>{t.label}</button>
        ))}
      </div>
      {tab === 'history' && <History />}
      {tab === 'saved' && <Saved />}
      {tab === 'sponsor' && <MySponsorships />}
      {tab === 'account' && <Account />}
    </section>
  );
}

function History() {
  const queryClient = useQueryClient();
  const [asking, setAsking] = useState<string | null>(null);
  const q = useQuery({ queryKey: ['my-recommendations'], queryFn: recommendationService.mine });
  const remove = useMutation({
    mutationFn: (id: string) => recommendationService.remove(id),
    onSuccess: () => { setAsking(null); void queryClient.invalidateQueries({ queryKey: ['my-recommendations'] }); toast.success('추천 기록을 지웠어요.'); },
    onError: (e) => { setAsking(null); toast.error(messageOf(e)); },
  });
  if (q.isPending) return <Loading />;
  if (q.isError) return <p role="alert">{messageOf(q.error)}</p>;
  if (!q.data.length) return <p className="muted">아직 추천 기록이 없어요. <Link to="/">첫 문장을 써 보세요.</Link></p>;
  return (
    <ul className="list">
      {q.data.map((r) => r.artwork && (
        <li key={r.id} className={`record-item${asking === r.id ? ' asking' : ''}`}>
          <Link to={`/result/${r.id}`} className="record">
            <ArtworkImage artwork={r.artwork} className="record-img" />
            <span className="stack tight">
              <span className="record-text">“{r.inputText}”</span>
              <span className="record-meta">{r.artwork.title} · {r.artwork.artist} · {new Date(r.createdAt).toLocaleDateString('ko-KR')}</span>
            </span>
          </Link>
          {/* 삭제: 한 번 더 확인한 뒤 지운다. 서버가 내 기록인지 다시 확인한다(남의 기록 403). */}
          <span className="record-actions">
            {asking === r.id ? (
              <>
                <button type="button" className="record-del danger" disabled={remove.isPending} onClick={() => remove.mutate(r.id)}>정말 삭제</button>
                <button type="button" className="record-del" onClick={() => setAsking(null)}>취소</button>
              </>
            ) : (
              <button type="button" className="record-del" aria-label={`“${r.inputText}” 기록 삭제`} onClick={() => setAsking(r.id)}>삭제</button>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Saved() {
  const q = useQuery({ queryKey: ['saved'], queryFn: artworkService.saved });
  if (q.isPending) return <Loading />;
  if (q.isError) return <p role="alert">{messageOf(q.error)}</p>;
  if (!q.data.length) return <p className="muted">저장한 작품이 없어요. <Link to="/artworks">갤러리 둘러보기</Link></p>;
  return <div className="grid">{q.data.map((a) => <ArtworkTile key={a.id} artwork={a} />)}</div>;
}

function MySponsorships() {
  const q = useQuery({ queryKey: ['my-sponsorships'], queryFn: sponsorshipService.mine });
  if (q.isPending) return <Loading />;
  if (q.isError) return <p role="alert">{messageOf(q.error)}</p>;
  return (
    <div className="stack">
      <Link to="/sponsor" className="btn secondary" style={{ alignSelf: 'flex-start' }}>작품 협찬 신청하기</Link>
      {q.data.length === 0 ? <p className="muted">아직 신청한 작품이 없어요.</p> : (
        <ul className="list">
          {q.data.map((s) => (
            <li key={s.id} className="card row-between">
              <span><strong className="serif">{s.title}</strong> <span className="muted">· {s.artistName}</span></span>
              <span className={`status ${s.status}`}>{STATUS[s.status]}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Account() {
  const { user, logout } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const navigate = useNavigate();
  const withdraw = useMutation({
    mutationFn: authService.withdraw,
    onSuccess: async () => { await logout().catch(() => undefined); toast.info('탈퇴했어요. 그동안 ARTMO를 써 줘서 고마워요.'); navigate('/'); },
    onError: (e) => toast.error(messageOf(e)),
  });
  return (
    <div className="account-grid">
      <div className="stack tight account-name">
        <strong style={{ fontSize: 18 }}>{user?.name || '이름 없음'}</strong>
        <p className="muted" style={{ margin: 0, fontSize: 14 }}>{user?.email || '이메일 없음'} · {user?.provider} 로그인</p>
      </div>
      <div className="stack">
        <button type="button" className="btn secondary" onClick={() => void logout().then(() => navigate('/'))}>로그아웃</button>
        <div className="card stack tight">
          <strong>회원 탈퇴</strong>
          <span className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>
            탈퇴하면 계정과 추천 기록·저장한 작품·문의가 모두 지워지고 되돌릴 수 없어요. 승인된 협찬 작품은 갤러리에 남아요.
          </span>
          {confirming ? (
            <div className="btn-row">
              <button type="button" className="btn secondary small" onClick={() => setConfirming(false)}>취소</button>
              <button type="button" className="btn danger small" onClick={() => withdraw.mutate()} disabled={withdraw.isPending}>
                {withdraw.isPending ? '탈퇴하는 중…' : '정말 탈퇴'}
              </button>
            </div>
          ) : (
            <button type="button" className="btn ghost small" style={{ alignSelf: 'flex-start' }} onClick={() => setConfirming(true)}>탈퇴하기</button>
          )}
        </div>
      </div>
      <InquiryForm />
    </div>
  );
}

const INQUIRY_MAX = 1000;

// 문의하기: PC는 내 정보 오른쪽, 모바일은 아래. 작성자는 서버가 로그인 정보로 정한다.
function InquiryForm() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const send = useMutation({
    mutationFn: (text: string) => inquiryService.create(text),
    onSuccess: () => { setMessage(''); toast.success('문의를 보냈어요. 소중한 의견 고마워요.'); },
    onError: (e) => {
      if (statusOf(e) === 400) setError(messageOf(e));
      else toast.error(messageOf(e));
    },
  });
  const length = message.trim().length;
  return (
    <form className="card stack tight inquiry-card" noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setError('');
        if (!length) { setError('문의 내용을 적어 주세요.'); return; }
        send.mutate(message.trim());
      }}>
      <strong>문의하기</strong>
      <label htmlFor="inquiry" className="sr-only">문의 내용</label>
      <textarea id="inquiry" className="input inquiry-input" rows={3} maxLength={INQUIRY_MAX} value={message}
        placeholder="개선사항이나 기타 문의사항 적어주시면 감사하겠습니다."
        aria-describedby="inquiry-help" aria-invalid={Boolean(error)}
        onChange={(e) => { setMessage(e.target.value); setError(''); }} />
      <div className="inquiry-foot">
        <span id="inquiry-help" className={error ? 'field-error' : 'muted'} role={error ? 'alert' : undefined}>{error || `${length} / ${INQUIRY_MAX}`}</span>
        <button type="submit" className="glass-btn small" disabled={send.isPending || !length}>{send.isPending ? '보내는 중…' : '보내기'}</button>
      </div>
    </form>
  );
}
