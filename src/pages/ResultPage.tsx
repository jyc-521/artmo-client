import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { SupportInfo } from '../types';
import { toast } from 'react-toastify';
import { recommendationService } from '../services/recommendationApi';
import { artworkService } from '../services/artworkApi';
import { loadAmbient } from '../services/ambient';
import { companionFor } from '../utils/companion';
import { cardFileName, renderCard, shareOrDownload, downloadFile } from '../services/share';
import { useAuth } from '../contexts/AuthContext';
import ArtworkImage from '../components/ArtworkImage';
import ShareCard from '../components/ShareCard';
import Loading from '../components/Loading';
import { messageOf } from '../utils/errorMessage';

const MUSEUM: Record<string, string> = { met: '메트로폴리탄 미술관', aic: '시카고 미술관', sponsor: 'ARTMO 협찬 작가' };

export default function ResultPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<'' | 'save' | 'share'>('');
  // 결과 화면만 어두운 전시실 분위기로. 다른 화면으로 나가면 원래대로.
  useEffect(() => {
    document.body.classList.add('room');
    return () => document.body.classList.remove('room');
  }, []);
  const support = useQueryClient().getQueryData<SupportInfo>(['support', id]);
  const query = useQuery({ queryKey: ['recommendation', id], queryFn: () => recommendationService.get(id), enabled: Boolean(id) });
  const artworkId = query.data?.artwork?.id;
  // 작품 색을 배경에 번지게 하는 잔광. 실패하면 그냥 어두운 배경으로 둔다.
  const ambient = useQuery({
    queryKey: ['ambient', artworkId], queryFn: () => loadAmbient(artworkId!),
    enabled: artworkId !== undefined, staleTime: Infinity, retry: false,
  });
  const saveArtwork = useMutation({
    mutationFn: (artworkId: number) => artworkService.save(artworkId),
    onSuccess: () => toast.success('작품을 저장했어요. 마이페이지에서 볼 수 있어요.'),
    onError: (e) => toast.error(messageOf(e)),
  });

  if (query.isPending) return <section className="page"><Loading /></section>;
  if (query.isError || !query.data.artwork) {
    return (
      <section className="page center">
        <p>{query.isError ? messageOf(query.error) : '작품 정보를 찾을 수 없어요.'}</p>
        <Link to="/" className="btn">다시 쓰기</Link>
      </section>
    );
  }
  const rec = query.data;
  const art = rec.artwork!;

  const makeCard = async (mode: 'save' | 'share') => {
    if (!cardRef.current) return;
    setBusy(mode);
    try {
      const file = await renderCard(cardRef.current, cardFileName(art.title));
      const outcome = mode === 'share' ? await shareOrDownload(file) : (downloadFile(file), 'downloaded' as const);
      if (outcome !== 'cancelled') {
        void recommendationService.recordShare(rec.id).catch(() => undefined);
        if (outcome === 'downloaded') toast.success('카드 이미지를 저장했어요. 인스타 스토리에 올려 보세요.');
      }
    } catch {
      toast.error('카드 이미지를 만들지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setBusy('');
    }
  };

  const copyLink = async () => {
    const url = `${window.location.origin}/#/result/${rec.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('링크를 복사했어요.');
    } catch {
      toast.info(url);
    }
  };

  return (
    <section className="page wide result-room" style={ambient.data ? ({ '--tint': ambient.data.tint } as CSSProperties) : undefined}>
      <div className={`room-ambient${ambient.data ? ' on' : ''}`} aria-hidden="true"
        style={ambient.data ? { backgroundImage: `url(${ambient.data.backdrop})` } : undefined} />
      <div className="result-layout">
        <div className="room-stage">
          <Link to={`/artworks/${art.id}`} className="artwork-frame" aria-label={`${art.title} 작품 상세 보기`}>
            <ArtworkImage artwork={art} loading="eager" />
          </Link>
        </div>
        <div className="stack">
          {/* 작품 설명판: 작품명·작가 + 하트(작품 저장) */}
          <div className="track">
            <div className="stack tight" style={{ minWidth: 0 }}>
              <h1 className="work-title">{art.title}</h1>
              <span className="muted">{art.artist}{art.year ? ` · ${art.year}` : ''}</span>
              {art.medium && <span className="muted label-meta">{art.medium}</span>}
            </div>
            <button type="button" className="heart" aria-label="작품 저장" title="작품 저장"
              onClick={() => (isAuthenticated ? saveArtwork.mutate(art.id) : navigate('/login', { state: { from: `/result/${rec.id}` } }))}
              disabled={saveArtwork.isPending} aria-pressed={saveArtwork.isSuccess}>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
          {/* 해석을 큰따옴표로 크게. 사용자가 쓴 문장은 본인에게만 작게 보여 준다(링크로 본 사람에겐 숨김). */}
          <p className="quote museum-quote"><span className="qmark">“</span>{rec.interpretation}<span className="qmark">”</span></p>
          {support && (
            <div className="support-note" role="note">
              <span>{support.message}</span>
              <ul className="support-list">
                {support.resources.map((r) => {
                  const isWeb = r.contact.startsWith('https://');
                  const href = isWeb ? r.contact : `tel:${r.contact.replace(/[^0-9]/g, '')}`;
                  return (
                    <li key={r.name}>
                      <a href={href} target={isWeb ? '_blank' : undefined} rel={isWeb ? 'noopener noreferrer' : undefined}>
                        {r.name} {isWeb ? '' : r.contact}
                      </a>
                      <span className="muted"> · {r.detail}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {rec.isMine && <p className="my-sentence"><span>내가 남긴 문장</span>{rec.inputText}</p>}
          <p className="companion">
            <span className="companion-label">지금 같이 있으면 좋은 사람</span>
            <span className="companion-dot" aria-hidden="true">·</span>
            <span className="companion-name">{companionFor(rec.emotionTags)}</span>
          </p>
          {rec.emotionTags.length > 0 && (
            <p className="tag-line" aria-label="감정 태그">{rec.emotionTags.map((t) => `#${t}`).join('  ')}</p>
          )}
          {/* 행동: 주 행동은 작품 색을 입힌 버튼 하나, 나머지는 상자 없이 아이콘+글자 */}
          <div className="result-actions">
            <div className="ivory-row">
              <button type="button" className="ivory-btn soft" onClick={() => void makeCard('save')} disabled={busy !== ''}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                {busy === 'save' ? '만드는 중…' : '이미지 저장'}
              </button>
              <button type="button" className="ivory-btn" onClick={() => void makeCard('share')} disabled={busy !== ''}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>
                {busy === 'share' ? '만드는 중…' : '스토리에 공유'}
              </button>
            </div>
            <div className="quiet-actions">
              <button type="button" className="quiet" onClick={() => void copyLink()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
                링크 복사
              </button>
              <Link to="/" className="quiet">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4" /></svg>
                다른 문장 쓰기
              </Link>
            </div>
          </div>
          <span className="source-line">
            출처: {MUSEUM[art.source] ?? ''}{art.isPublicDomain ? ' · 퍼블릭 도메인' : ''}
          </span>
        </div>
      </div>
      <ShareCard ref={cardRef} recommendation={rec} ambient={ambient.data} />
    </section>
  );
}
