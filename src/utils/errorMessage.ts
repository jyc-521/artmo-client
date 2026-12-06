import axios from 'axios';

export function statusOf(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

// 서버가 보낸 안전한 한국어 메시지만 보여준다. 5xx 원문은 일반 문구로 바꾼다.
export function messageOf(error: unknown): string {
  if (axios.isAxiosError<{ message?: string; error?: { message?: string } }>(error)) {
    const status = error.response?.status;
    if (!error.response) return '서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.';
    if (status === 429) return error.response.data?.message ?? '잠시 후 다시 시도해 주세요.';
    if (status && status >= 500 && status !== 503) return '문제가 생겼어요. 잠시 후 다시 시도해 주세요.';
    return error.response.data?.message ?? error.response.data?.error?.message ?? '요청에 실패했어요.';
  }
  const code = (error as { code?: string } | null)?.code;
  if (code && AUTH_MESSAGES[code]) return AUTH_MESSAGES[code];
  return error instanceof Error ? error.message : '요청에 실패했어요. 다시 시도해 주세요.';
}

// Supabase 인증 오류(영어 원문)를 한국어로 바꾼다.
const AUTH_MESSAGES: Record<string, string> = {
  over_email_send_rate_limit: '지금 가입 메일이 많이 몰렸어요. 잠시 후 다시 시도하거나 Google로 로그인해 주세요.',
  over_request_rate_limit: '요청이 많아요. 잠시 후 다시 시도해 주세요.',
  user_already_exists: '이미 가입된 이메일이에요. 로그인해 주세요.',
  email_exists: '이미 가입된 이메일이에요. 로그인해 주세요.',
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않아요.',
  email_not_confirmed: '메일함에서 가입 확인 링크를 먼저 눌러 주세요.',
  weak_password: '비밀번호가 너무 쉬워요. 8자 이상으로 더 길게 정해 주세요.',
  email_address_invalid: '사용할 수 없는 이메일 주소예요.',
};
