import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { artworkService } from '../services/artworkApi';
import { useAuth } from '../contexts/AuthContext';
import ArtworkImage from '../components/ArtworkImage';
import Loading from '../components/Loading';
import { messageOf } from '../utils/errorMessage';
import { useRoom } from '../hooks/useRoom';

const MUSEUM: Record<string, string> = { met: 'The Metropolitan Museum of Art', aic: 'The Art Institute of Chicago', sponsor: 'ARTMO Sponsored Artist' };

export default function ArtworkDetailPage() {
  useRoom();
  const id = Number(useParams().id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();
  const query = useQuery({ queryKey: ['artwork', id], queryFn: () => artworkService.get(id), enabled: Number.isInteger(id) });
  const saved = useQuery({ queryKey: ['saved'], queryFn: artworkService.saved, enabled: isAuthenticated });
  const isSaved = Boolean(saved.data?.some((a) => a.id === id));
  const toggle = useMutation({
    mutationFn: () => (isSaved ? artworkService.unsave(id) : artworkService.save(id)),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['saved'] });
      toast.success(isSaved ? '저장을 취소했어요.' : '작품을 저장했어요.');
    },
    onError: (e) => toast.error(messageOf(e)),
  });

  if (query.isPending) return <section className="page wide hall"><Loading /></section>;
  if (query.isError) return <section className="page wide hall center"><p>{messageOf(query.error)}</p><Link to="/artworks">갤러리로</Link></section>;
  const art = query.data;

  return (
    <section className="page wide hall detail">
      <Link to="/artworks" className="back-link">← 갤러리</Link>
      <div className="result-layout">
        <div className="artwork-frame"><ArtworkImage artwork={art} loading="eager" /></div>
        <div className="stack">
          <div className="row-between" style={{ alignItems: 'flex-start' }}>
            <div className="stack tight">
              <h1 className="work-title" style={{ fontSize: 26 }}>{art.title}</h1>
              <span className="muted">{[art.artist, art.year, art.medium].filter(Boolean).join(' · ')}</span>
            </div>
            <button type="button" className="heart" aria-label={isSaved ? '저장 취소' : '작품 저장'} title={isSaved ? '저장 취소' : '작품 저장'}
              aria-pressed={isSaved} disabled={toggle.isPending}
              onClick={() => (isAuthenticated ? toggle.mutate() : navigate('/login', { state: { from: `/artworks/${id}` } }))}>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
              </svg>
            </button>
          </div>
          {art.description && (
            <section className="stack tight">
              <h2 className="h2" style={{ fontSize: 17 }}>작품 해설</h2>
              <p style={{ margin: 0, lineHeight: 1.8 }}>{art.description}</p>
            </section>
          )}
          {MUSEUM[art.source] && <p className="museum-name">{MUSEUM[art.source]}</p>}
          {art.source !== 'sponsor' && art.sourceUrl && (
            <a className="detail-link" href={art.sourceUrl} target="_blank" rel="noopener noreferrer">
              작품 상세 정보보기 <span aria-hidden="true">→</span><span className="sr-only">(새 창)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
