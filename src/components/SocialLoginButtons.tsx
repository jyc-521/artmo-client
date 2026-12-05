import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { authService, type SocialProvider } from '../services/authApi';
import { authConfigured } from '../config/supabase';
import { messageOf } from '../utils/errorMessage';

const BUTTONS = [
  { key: 'google', provider: 'google', label: 'Google로 계속하기', en: 'Continue with Google' },
  { key: 'naver', provider: 'custom:naver', label: '네이버로 계속하기', en: 'Continue with Naver' },
] as const;

function Logo({ name }: { name: 'google' | 'naver' }) {
  if (name === 'google') {
    return (
      <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <rect width="20" height="20" rx="4" fill="#03C75A" />
      <path fill="#fff" d="M11.4 10.6 8.4 6H6v8h2.6V9.4l3 4.6H14V6h-2.6z" />
    </svg>
  );
}

// english면 영어 문구. divider는 버튼이 있을 때만 위에 보인다.
export default function SocialLoginButtons({ english = false, divider }: { english?: boolean; divider?: string }) {
  const [redirecting, setRedirecting] = useState<SocialProvider | null>(null);
  const [message, setMessage] = useState('');
  const providers = useQuery({ queryKey: ['auth-providers'], queryFn: authService.providers, staleTime: 60_000, retry: false });
  const shown = BUTTONS.filter((b) => providers.data?.[b.key]);
  if (!authConfigured || !shown.length) return null;
  return (
    <section aria-label="소셜 로그인" className="stack tight social">
      {divider && <p className="or-divider"><span>{divider}</span></p>}
      <div className="social-buttons">
        {shown.map((b) => (
          <button key={b.key} type="button" className="btn secondary social-btn" disabled={redirecting !== null}
            onClick={() => {
              setMessage('');
              setRedirecting(b.provider);
              authService.socialLogin(b.provider).catch((e: unknown) => {
                setMessage(messageOf(e));
                setRedirecting(null);
              });
            }}>
            <Logo name={b.key} />
            <span>{redirecting === b.provider ? (english ? 'Redirecting…' : '이동 중…') : english ? b.en : b.label}</span>
          </button>
        ))}
      </div>
      {message && <p role="alert" className="field-error">{message}</p>}
    </section>
  );
}
