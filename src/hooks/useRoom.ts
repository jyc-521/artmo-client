import { useEffect } from 'react';

// 어두운 전시실 톤(body.room)을 이 화면에 있는 동안만 켠다.
export function useRoom() {
  useEffect(() => {
    document.body.classList.add('room');
    return () => document.body.classList.remove('room');
  }, []);
}
