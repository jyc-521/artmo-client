import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { sponsorshipService, type SponsorshipInput } from '../services/sponsorshipApi';
import { messageOf } from '../utils/errorMessage';
import HallHeader from '../components/HallHeader';
import { useRoom } from '../hooks/useRoom';

// 작가 정보 → 작품 정보 → 추천 매칭(감정 태그 1~3개) → 동의.
const TAGS = ['경이', '고독', '고요', '광활함', '그리움', '기쁨', '나른함', '두려움', '따뜻함', '몽환', '벅참', '부끄러움', '분노', '불안', '사랑', '설렘',
  '슬픔', '쓸쓸함', '안도', '유쾌함', '자유', '지루함', '지침', '짜증', '차가움', '초조', '평온', '향수', '허기', '혼란', '후회', '희망'];
const TAG_MAX = 3;


export default function SponsorPage() {
  useRoom();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<SponsorshipInput>({
    defaultValues: { title: '', artistName: '', imageUrl: '', description: '', licenseAgreed: false, goodsConsent: false,
      email: '', portfolioUrl: '', artistBio: '', year: '', medium: '', size: '', emotionTags: [] },
  });
  const agreed = watch('licenseAgreed');
  const tags = watch('emotionTags');
  const [tagError, setTagError] = useState(false);

  const create = useMutation({
    mutationFn: sponsorshipService.create,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['my-sponsorships'] });
      toast.success('신청했어요. 심사 결과는 마이페이지에서 볼 수 있어요.');
      navigate('/me?tab=sponsor');
    },
    onError: (e) => toast.error(messageOf(e)),
  });
  const submit = (v: SponsorshipInput) => {
    if (!v.emotionTags.length) { setTagError(true); return; }
    create.mutate(v);
  };
  const toggleTag = (t: string) => {
    setTagError(false);
    if (tags.includes(t)) setValue('emotionTags', tags.filter((x) => x !== t));
    else if (tags.length < TAG_MAX) setValue('emotionTags', [...tags, t]);
  };

  return (
    <section className="page wide hall">
      <HallHeader title="작품 협찬 신청" desc="승인되면 작품이 갤러리와 추천 후보에 올라가요." />
      <div className="sponsor-layout single">
        <form className="stack sponsor-form" onSubmit={handleSubmit(submit)} noValidate>
          <fieldset className="glass-card sp-section">
            <legend className="sp-legend"><span>01</span>작가 정보</legend>
            <div className="sp-grid">
              <div className="field">
                <label htmlFor="s-artist">이름 또는 활동명 <em>필수</em></label>
                <input id="s-artist" className="input" placeholder="사이트에 표시돼요" {...register('artistName', { required: '이름을 입력해 주세요.', maxLength: { value: 100, message: '100자 이하' } })} />
                {errors.artistName && <span className="field-error">{errors.artistName.message}</span>}
              </div>
              <div className="field">
                <label htmlFor="s-email">이메일 <em>필수</em></label>
                <input id="s-email" type="email" className="input" placeholder="검토 결과를 알려 드려요" {...register('email', { required: '이메일을 입력해 주세요.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '이메일 형식을 확인해 주세요.' } })} />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </div>
            </div>
            <div className="field">
              <label htmlFor="s-portfolio">포트폴리오 / SNS 링크</label>
              <input id="s-portfolio" className="input" inputMode="url" placeholder="https://" {...register('portfolioUrl', { pattern: { value: /^https:\/\/\S+$/, message: 'https로 시작하는 주소만 쓸 수 있어요.' } })} />
              {errors.portfolioUrl && <span className="field-error">{errors.portfolioUrl.message}</span>}
            </div>
            <div className="field">
              <label htmlFor="s-bio">짧은 작가 소개</label>
              <textarea id="s-bio" className="textarea" rows={2} placeholder="2~3줄이면 충분해요" {...register('artistBio', { maxLength: { value: 500, message: '500자 이하' } })} />
            </div>
          </fieldset>

          <fieldset className="glass-card sp-section">
            <legend className="sp-legend"><span>02</span>작품 정보</legend>
            <div className="field">
              <label htmlFor="s-title">작품 제목 <em>필수</em></label>
              <input id="s-title" className="input" {...register('title', { required: '작품 제목을 입력해 주세요.', maxLength: { value: 200, message: '200자 이하' } })} />
              {errors.title && <span className="field-error">{errors.title.message}</span>}
            </div>
            <div className="field">
              <label htmlFor="s-image">작품 이미지 주소 <em>필수</em></label>
              <input id="s-image" className="input" inputMode="url" placeholder="https:// 로 시작하는 jpg·png 주소"
                {...register('imageUrl', { required: '이미지 주소를 입력해 주세요.', pattern: { value: /^https:\/\/\S+$/, message: 'https로 시작하는 주소만 쓸 수 있어요.' } })} />
              <span className="sp-hint">긴 변이 1200px 이상인 이미지를 권장해요.</span>
              {errors.imageUrl && <span className="field-error">{errors.imageUrl.message}</span>}
            </div>
            <div className="sp-grid three">
              <div className="field"><label htmlFor="s-year">제작 연도</label><input id="s-year" className="input" inputMode="numeric" placeholder="2026" {...register('year')} /></div>
              <div className="field"><label htmlFor="s-medium">매체·재료</label><input id="s-medium" className="input" placeholder="유화, 디지털 등" {...register('medium')} /></div>
              <div className="field"><label htmlFor="s-size">크기</label><input id="s-size" className="input" placeholder="53×45cm" {...register('size')} /></div>
            </div>
            <div className="field">
              <label htmlFor="s-desc">작품 설명 / 작가 노트</label>
              <textarea id="s-desc" className="textarea" rows={4} {...register('description', { maxLength: { value: 2000, message: '2000자 이하' } })} />
            </div>
          </fieldset>

          <fieldset className="glass-card sp-section">
            <legend className="sp-legend"><span>03</span>ARTMO 추천 매칭</legend>
            <div className="field">
              <span className="sp-label" id="s-tags-label">감정·분위기 태그 <em>필수</em> <small>{tags.length} / {TAG_MAX}</small></span>
              <div className="sp-tags" role="group" aria-labelledby="s-tags-label">
                {TAGS.map((t) => (
                  <button key={t} type="button" className="sp-tag" aria-pressed={tags.includes(t)} onClick={() => toggleTag(t)}
                    disabled={!tags.includes(t) && tags.length >= TAG_MAX}>#{t}</button>
                ))}
              </div>
              {tagError && <span className="field-error" role="alert">감정 태그를 1개 이상 골라 주세요.</span>}
            </div>
          </fieldset>

          <div className="glass-card sp-consent">
            <label>
              <input type="checkbox" {...register('licenseAgreed')} />
              <span><strong>(필수)</strong> 이 작품의 저작권이 작가 본인에게 있으며, ARTMO가 작품을 추천 카드에 사용하고 사용자가 SNS에 공유하는 것에 동의합니다.</span>
            </label>
            <label>
              <input type="checkbox" {...register('goodsConsent')} />
              <span><strong>(선택)</strong> 추후 굿즈(엽서·포스터) 제작·판매에 작품을 사용하는 것에 동의합니다. 조건과 수수료는 별도로 안내합니다.</span>
            </label>
          </div>
          <button type="submit" className="glass-btn sp-submit" disabled={!agreed || create.isPending}>
            {create.isPending ? '신청 중…' : agreed ? '신청하기' : '필수 동의 후 신청할 수 있어요'}
          </button>
        </form>

      </div>
    </section>
  );
}
