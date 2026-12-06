import { authApi } from './http';
import type { DataResponse, Inquiry } from '../types';

// 문의하기: 남기기는 로그인 사용자, 목록·처리 표시는 관리자(서버가 403으로 강제).
export const inquiryService = {
  create: async (message: string) =>
    (await authApi.post<DataResponse<Inquiry>>('/api/inquiries', { message })).data.data,
  list: async () => (await authApi.get<DataResponse<Inquiry[]>>('/api/inquiries')).data.data,
  setStatus: async (id: number, status: Inquiry['status']) =>
    (await authApi.put<DataResponse<Inquiry>>(`/api/inquiries/${id}`, { status })).data.data,
};
