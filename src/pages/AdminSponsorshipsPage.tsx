import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { sponsorshipService } from '../services/sponsorshipApi';
import Loading from '../components/Loading';
import ArtworkImage from '../components/ArtworkImage';
import { messageOf } from '../utils/errorMessage';
import type { Sponsorship } from '../types';
import { useRoom } from '../hooks/useRoom';
import HallHeader from '../components/HallHeader';

const FILTERS: { key: Sponsorship['status']; label: string }[] = [
  { key: 'pending', label: '심사 대기' },
  { key: 'approved', label: '승인' },
  { key: 'rejected', label: '거절' },
];

export default function AdminSponsorshipsPage() {
  useRoom();
  const [status, setStatus] = useState<Sponsorship['status']>('pending');
  const queryClient = useQueryClient();
  const q = useQuery({ queryKey: ['admin-sponsorships', status], queryFn: () => sponsorshipService.list(status) });
  const done = (msg: string) => {
    void queryClient.invalidateQueries({ queryKey: ['admin-sponsorships'] });
    void queryClient.invalidateQueries({ queryKey: ['artworks'] });
    toast.success(msg);
  };
  const approve = useMutation({ mutationFn: sponsorshipService.approve, onSuccess: () => done('승인했어요. 갤러리에 추가됐어요.'), onError: (e) => toast.error(messageOf(e)) });
  const reject = useMutation({ mutationFn: sponsorshipService.reject, onSuccess: () => done('거절했어요.'), onError: (e) => toast.error(messageOf(e)) });

  return (
    <section className="page wide hall stack">
      <HallHeader title="협찬 심사" action={<Link to="/admin" className="glass-btn ghost plain">관리자 홈</Link>} />
      <div className="glass-seg" role="group" aria-label="상태">
        {FILTERS.map((f) => <button key={f.key} type="button" aria-pressed={status === f.key} onClick={() => setStatus(f.key)}>{f.label}</button>)}
      </div>
      {q.isPending ? <Loading /> : q.isError ? <p role="alert">{messageOf(q.error)}</p> : q.data.length === 0 ? (
        <p className="muted">해당하는 신청이 없어요.</p>
      ) : (
        <ul className="list">
          {q.data.map((s) => (
            <li key={s.id} className="glass-card review">
              <ArtworkImage artwork={{ imageUrl: s.imageUrl, title: s.title, artist: s.artistName }} className="review-img" />
              <div className="stack tight">
                <strong className="review-title">{s.title}</strong>
                <span className="muted">{[s.artistName, s.year, s.medium, s.size].filter(Boolean).join(' · ')} · {new Date(s.createdAt).toLocaleDateString('ko-KR')}</span>
                {!!s.emotionTags?.length && <p className="review-tags">{s.emotionTags.map((t) => <span key={t}>#{t}</span>)}</p>}
                {s.description && <p className="review-desc">{s.description}</p>}
                {s.artistBio && <p className="review-bio"><span>작가 소개</span>{s.artistBio}</p>}
                <span className="review-meta">
                  {s.email && <>{s.email} · </>}
                  {s.portfolioUrl && <><a href={s.portfolioUrl} target="_blank" rel="noopener noreferrer" className="plain review-link">포트폴리오</a> · </>}
                  굿즈 동의 {s.goodsConsent ? '예' : '아니오'}
                </span>
                {s.status === 'pending' ? (
                  <div className="review-actions">
                    <button type="button" className="glass-btn ghost" onClick={() => reject.mutate(s.id)} disabled={reject.isPending || approve.isPending}>거절</button>
                    <button type="button" className="glass-btn" onClick={() => approve.mutate(s.id)} disabled={reject.isPending || approve.isPending}>승인</button>
                  </div>
                ) : (
                  <span className={`review-badge ${s.status}`}>{s.status === 'approved' ? '승인됨' : '거절됨'}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
