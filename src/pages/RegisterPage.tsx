import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../services/authApi';
import { authConfigured } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import SocialLoginButtons from '../components/SocialLoginButtons';
import { messageOf } from '../utils/errorMessage';
import { useRoom } from '../hooks/useRoom';

interface Form { name: string; email: string; password: string; confirm: string }

export default function RegisterPage() {
  useRoom();
  const [showPw, setShowPw] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<Form>();
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const { refresh } = useAuth();
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async ({ name, email, password }) => {
    setMessage('');
    try {
      const result = await authService.register(email, password, name);
      if (result.session) {
        await refresh();
        navigate('/me', { replace: true });
      } else {
        setSent(true);
      }
    } catch (e) {
      setMessage(messageOf(e));
    }
  });

  if (sent) {
    return (
      <section className="hall auth-room">
        <div className="stack auth-panel center">
        <h1 className="hall-title">가입 확인 메일을 보냈어요</h1>
        <p className="muted">메일의 링크를 누르면 가입이 끝나요.</p>
        <Link to="/login" className="btn">로그인으로</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="hall auth-room">
      <form className="stack auth-panel glass" onSubmit={onSubmit} noValidate>
        <p className="glass-logo" aria-hidden="true">ARTMO</p>
        <h1 className="sr-only">Sign Up</h1>
        <nav className="glass-tabs" aria-label="로그인·회원가입">
          <Link to="/login" className="plain">Sign In</Link>
          <span aria-current="page">Sign Up</span>
        </nav>
        <div className="field">
          <label htmlFor="name">Name</label>
          <span className="icon-input">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>
            <input id="name" className="input" autoComplete="nickname" placeholder="Your name" {...register('name', { required: '이름을 입력해 주세요.', maxLength: { value: 80, message: '80자 이하로 입력해 주세요.' } })} />
          </span>
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="r-email">Email</label>
          <span className="icon-input">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            <input id="r-email" type="email" className="input" autoComplete="email" placeholder="you@example.com" {...register('email', { required: '이메일을 입력해 주세요.' })} />
          </span>
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="r-password">Password</label>
          <span className="icon-input">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
            <input id="r-password" type={showPw ? 'text' : 'password'} className="input" autoComplete="new-password" placeholder="At least 8 characters" {...register('password', { required: '비밀번호를 입력해 주세요.', minLength: { value: 8, message: '8자 이상으로 정해 주세요.' } })} />
            <button type="button" className="eye" aria-label={showPw ? '비밀번호 숨기기' : '비밀번호 보기'} aria-pressed={showPw} onClick={() => setShowPw((v) => !v)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{!showPw && <path d="m4 4 16 16" />}</svg>
            </button>
          </span>
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="r-confirm">Confirm Password</label>
          <span className="icon-input">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
            <input id="r-confirm" type={showPw ? 'text' : 'password'} className="input" autoComplete="new-password" {...register('confirm', { validate: (v) => v === watch('password') || '비밀번호가 서로 달라요.' })} />
          </span>
          {errors.confirm && <span className="field-error">{errors.confirm.message}</span>}
        </div>
        {message && <p className="field-error" role="alert" style={{ margin: 0 }}>{message}</p>}
        <button type="submit" className="glass-submit" disabled={isSubmitting || !authConfigured}>{isSubmitting ? 'Signing up…' : 'Sign Up'}</button>
        <SocialLoginButtons english divider="or continue with" />
        <p className="glass-foot">Already have an account? <Link to="/login" className="plain">Sign in</Link></p>
      </form>
    </section>
  );
}
