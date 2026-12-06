import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { authService } from '../services/authApi';
import { artworkService } from '../services/artworkApi';
import { useAuth } from '../contexts/AuthContext';
import Loading from '../components/Loading';
import { messageOf } from '../utils/errorMessage';
import type { UserType } from '../types';
import { useRoom } from '../hooks/useRoom';
import HallHeader from '../components/HallHeader';

export default function AdminPage() {
  useRoom();
  return (
    <section className="page wide hall stack">
      <HallHeader title="관리자" action={<Link to="/admin/sponsorships" className="glass-btn ghost plain">협찬 심사</Link>} />
      <Users />
      <Artworks />
    </section>
  );
}

function Users() {
  const { user: me } = useAuth();
  const queryClient = useQueryClient();
  const [pending, setPending] = useState<{ id: string; type: UserType } | null>(null);
  const q = useQuery({ queryKey: ['admin-users'], queryFn: authService.listUsers });
  const change = useMutation({
    mutationFn: ({ id, type }: { id: string; type: UserType }) => authService.changeUserType(id, type),
    onSuccess: () => { setPending(null); void queryClient.invalidateQueries({ queryKey: ['admin-users'] }); toast.success('역할을 바꿨어요.'); },
    onError: (e) => { setPending(null); toast.error(messageOf(e)); },
  });
  return (
    <section className="card stack">
      <div className="stack tight">
        <h2 className="h2">사용자 역할 관리</h2>
        <p className="muted" style={{ margin: 0, fontSize: 14 }}>바꾸기 전에 대상 UUID를 확인하세요. 마지막 관리자의 권한 해제는 서버가 거절해요(409).</p>
      </div>
      {q.isPending ? <Loading /> : q.isError ? <p role="alert">{messageOf(q.error)}</p> : (
        <div className="table-wrap">
          <table className="user-table">
            <thead><tr><th>사용자·UUID</th><th>이메일</th><th>방식·상태</th><th>역할</th><th>변경</th></tr></thead>
            <tbody>
              {q.data.map((u) => {
                const next: UserType = u.userType === 'admin' ? 'user' : 'admin';
                const asking = pending?.id === u.id;
                return (
                  <tr key={u.id}>
                    <td>
                      <span className="user-name">{u.name}{u.id === me?.id ? ' (나)' : ''}</span>
                      <code className="user-uuid">{u.id}</code>
                    </td>
                    <td>{u.email || '미제공'}</td>
                    <td>{u.provider} · {u.isActive ? '활성' : '비활성'}</td>
                    <td><span className={`role-badge${u.userType === 'admin' ? ' admin' : ''}`}>{u.userType === 'admin' ? '관리자' : '일반'}</span></td>
                    <td>
                      {asking ? (
                        <div className="btn-row">
                          <button type="button" className="glass-btn small" disabled={change.isPending}
                            onClick={() => change.mutate({ id: u.id, type: next })}>{next === 'admin' ? '관리자로 변경' : '일반으로 변경'}</button>
                          <button type="button" className="glass-btn ghost small" onClick={() => setPending(null)}>취소</button>
                        </div>
                      ) : (
                        <button type="button" className="glass-btn ghost small" disabled={!u.isActive || change.isPending}
                          aria-label={`${u.name}(${u.id}) 역할을 ${next === 'admin' ? '관리자' : '일반 사용자'}로 바꾸기`}
                          onClick={() => setPending({ id: u.id, type: next })}>{next === 'admin' ? '관리자로' : '일반 사용자로'}</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Artworks() {
  const queryClient = useQueryClient();
  const q = useQuery({ queryKey: ['admin-artworks'], queryFn: () => artworkService.list({ limit: 60 }) });
  const hide = useMutation({
    mutationFn: (id: number) => artworkService.update(id, { isVisible: false }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin-artworks'] });
      void queryClient.invalidateQueries({ queryKey: ['artworks'] });
      toast.success('작품을 숨겼어요. 추천 후보에서도 빠져요.');
    },
    onError: (e) => toast.error(messageOf(e)),
  });
  return (
    <section className="card stack">
      <h2 className="h2">작품 (최근 60점)</h2>
      <p className="muted" style={{ margin: 0, fontSize: 14 }}>이미지가 깨지거나 분위기와 맞지 않는 작품은 숨기세요.</p>
      {q.isPending ? <Loading /> : q.isError ? <p role="alert">{messageOf(q.error)}</p> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>작품</th><th>작가</th><th>감정 태그</th><th aria-label="관리" /></tr></thead>
            <tbody>
              {q.data.map((a) => (
                <tr key={a.id}>
                  <td><Link to={`/artworks/${a.id}`}>{a.title}</Link></td>
                  <td>{a.artist}</td>
                  <td>{a.emotionTags.map((t) => `#${t}`).join(' ')}</td>
                  <td><button type="button" className="btn ghost small" onClick={() => hide.mutate(a.id)} disabled={hide.isPending}>숨기기</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
