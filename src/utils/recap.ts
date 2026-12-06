import type { Artwork, Recommendation } from '../types';

// 월간 리캡 계산. 1080×1920 시안 좌표를 비율(%)로 옮겼고, 감정 순위대로 자리·크기(카드 폭 대비 %)가 정해진다.
export interface MonthRecap { size: number; words: string[]; art: Artwork | null; month: string; year: number; mm: string }
export const RECAP_SLOTS = [
  { left: 13.9, top: 34.4, size: 27.8 },
  { left: 46.3, top: 26.0, size: 13.9 },
  { left: 57.4, top: 58.3, size: 13.9 },
  { left: 9.3, top: 60.9, size: 13.9 },
  { left: 37.0, top: 76.0, size: 10.2 },
  { left: 71.3, top: 43.8, size: 9.3 },
  { left: 12.0, top: 25.0, size: 8.3 },
  { left: 70.4, top: 75.0, size: 7.0 },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const RECAP_MIN = 3; // 이번 달 기분이 이 개수 이상일 때만 리캡을 연다

export function monthRecap(recs: Recommendation[] | undefined, now = new Date()): MonthRecap {
  const mine = (recs ?? []).filter((r) => {
    const d = new Date(r.createdAt);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });
  const count = new Map<string, number>();
  mine.forEach((r) => r.emotionTags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  const words = [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, RECAP_SLOTS.length).map(([w]) => w);
  // 1위 감정과 가장 자주 짝지어진 작품 → 배경에 은은하게 번지는 색
  const top = words[0];
  const art = (top ? mine.find((r) => r.artwork && r.emotionTags.includes(top))?.artwork : null) ?? null;
  return { size: mine.length, words, art, month: MONTHS[now.getMonth()] ?? '', year: now.getFullYear(), mm: String(now.getMonth() + 1).padStart(2, '0') };
}

