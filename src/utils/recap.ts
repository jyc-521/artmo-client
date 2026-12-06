import type { Artwork, Recommendation } from '../types';

// 월간 리캡 계산. 감정 순위대로 자리·크기가 정해진다.
// left·top은 감정 판 안의 %, size는 판 폭 대비 %(cqw). 세로 판(모바일 9:16)과 PC 판(3:4) 두 벌.
export interface MonthRecap {
  size: number; words: string[]; art: Artwork | null; month: string; year: number; mm: string;
  artworks: Artwork[]; artist: { name: string; count: number; works: Artwork[] } | null;
  days: number; tagCounts: [string, number][];
}
export const RECAP_SLOTS_PC = [
  { left: 10, top: 36, size: 24 },
  { left: 50, top: 25.5, size: 12 },
  { left: 57, top: 62, size: 12 },
  { left: 8, top: 64, size: 12 },
  { left: 35, top: 79, size: 9 },
  { left: 72, top: 46.5, size: 8.5 },
  { left: 11, top: 26.5, size: 7.5 },
  { left: 71, top: 79.5, size: 6.5 },
];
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
export const RECAP_MIN = 3; // 지난달 기분이 이 개수 이상일 때만 리캡을 연다
export const RECAP_WORKS_MAX = 12; // 요약에 거는 작품 수(스크롤로 본다). 더 많으면 끝에 '…'로 추천 기록에 안내

// 리캡은 지난달을 집계한다(1월이면 작년 12월).
export function recapMonth(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth() - 1, 1);
}

export function monthRecap(recs: Recommendation[] | undefined, today = new Date()): MonthRecap {
  const now = recapMonth(today);
  const mine = (recs ?? []).filter((r) => {
    const d = new Date(r.createdAt);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });
  const count = new Map<string, number>();
  mine.forEach((r) => r.emotionTags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  const tagCounts = [...count.entries()].sort((a, b) => b[1] - a[1]);
  const words = tagCounts.slice(0, RECAP_SLOTS.length).map(([w]) => w);
  // 1위 감정과 가장 자주 짝지어진 작품 → 배경에 은은하게 번지는 색
  const top = words[0];
  const art = (top ? mine.find((r) => r.artwork && r.emotionTags.includes(top))?.artwork : null) ?? null;
  // 지난달 만난 작품(중복 없이, 최근 순)과 가장 자주 만난 작가
  const artworks = [...new Map(mine.flatMap((r) => (r.artwork ? [[r.artwork.id, r.artwork] as const] : []))).values()];
  const byArtist = new Map<string, number>();
  mine.forEach((r) => { if (r.artwork?.artist) byArtist.set(r.artwork.artist, (byArtist.get(r.artwork.artist) ?? 0) + 1); });
  const [topArtist] = [...byArtist.entries()].sort((a, b) => b[1] - a[1]);
  const artist = topArtist ? { name: topArtist[0], count: topArtist[1], works: artworks.filter((a) => a.artist === topArtist[0]) } : null;
  const days = new Set(mine.map((r) => new Date(r.createdAt).toDateString())).size;
  return { size: mine.length, words, art, artworks, artist, days, tagCounts, month: MONTHS[now.getMonth()] ?? '', year: now.getFullYear(), mm: String(now.getMonth() + 1).padStart(2, '0') };
}

