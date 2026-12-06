import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../services/authApi';
import { authConfigured } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import SocialLoginButtons from '../components/SocialLoginButtons';
import { messageOf } from '../utils/errorMessage';
import { useRoom } from '../hooks/useRoom';

interface Form { email: string; password: string }

export default function LoginPage() {
  useRoom();
  const { register, handleSubmit, formState } = useForm<Form>();
  const [message, setMessage] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [params] = useSearchParams();
  const { isAuthenticated, refresh } = useAuth();
  const navigate = useNavigate();
  const askedFrom = (useLocation().state as { from?: string } | null)?.from;
  const from = askedFrom ?? '/me';
  const callbackError = params.get('error');
  const notice = params.get('notice');

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated, from, navigate]);

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setMessage('');
    try {
      await authService.login(email, password);
      await refresh();
      navigate(from, { replace: true });
    } catch (e) {
      setMessage(messageOf(e) === 'Invalid login credentials' ? '이메일 또는 비밀번호가 맞지 않아요.' : messageOf(e));
    }
  });

  const notices = (
    <>
      {!authConfigured && <p className="notice">로그인 설정(Supabase 환경변수)이 아직 없어요.</p>}
      {!notice && askedFrom?.startsWith('/me') && (
        <p className="muted" role="status">
          {askedFrom.includes('tab=history') ? '나의 기록은 로그인한 뒤 볼 수 있어요.' : '로그인하면 마이페이지에서 추천 기록과 저장한 작품을 볼 수 있어요.'}
        </p>
      )}
      {notice && <p className="muted" role="status">{notice}</p>}
      {callbackError && <p className="field-error" role="alert">{callbackError}</p>}
    </>
  );

  return (
    <section className="hall auth-room">
      <form className="stack auth-panel glass" onSubmit={onSubmit} noValidate>
        <p className="glass-logo" aria-hidden="true">ARTMO</p>
        <h1 className="sr-only">로그인</h1>
        <nav className="glass-tabs" aria-label="로그인·회원가입">
          <span aria-current="page">Sign In</span>
          <Link to="/register" className="plain">Sign Up</Link>
        </nav>
        {notices}
        <div className="field">
          <label htmlFor="email">이메일</label>
          <span className="icon-input">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            <input id="email" type="email" autoComplete="email" placeholder="you@example.com" className="input" {...register('email', { required: true })} />
          </span>
        </div>
        <div className="field">
          <label htmlFor="password">비밀번호</label>
          <span className="icon-input">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
            <input id="password" type={showPw ? 'text' : 'password'} autoComplete="current-password" className="input" {...register('password', { required: true })} />
            <button type="button" className="eye" aria-label={showPw ? '비밀번호 숨기기' : '비밀번호 보기'} aria-pressed={showPw} onClick={() => setShowPw((v) => !v)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{!showPw && <path d="m4 4 16 16" />}</svg>
            </button>
          </span>
        </div>
        {message && <p className="field-error" role="alert" style={{ margin: 0 }}>{message}</p>}
        <button type="submit" className="glass-submit" disabled={formState.isSubmitting || !authConfigured}>
          {formState.isSubmitting ? '로그인 중…' : '로그인'}
        </button>
        <SocialLoginButtons divider="또는 간편 로그인" />
        <p className="glass-foot">처음이세요? <Link to="/register" className="plain">회원가입</Link></p>
      </form>
    </section>
  );
}
