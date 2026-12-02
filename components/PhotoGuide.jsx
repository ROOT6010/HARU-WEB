import Link from 'next/link';
import { photo, services, serviceById, servicePath } from '../lib/portfolio.mjs';
import { photoGuides, wideShot } from '../lib/guide.mjs';
import CopyGuide from './CopyGuide';
import { InView, RollText } from './premium/Motion';
import { TitleCard, Mascot, Arrow } from './premium/Blocks';
import { PremiumHero, GlassZone } from './premium/Shell';
import { display } from './premium/fonts';
import s from './premium/premium.module.css';

export default function PhotoGuide({ type }) {
  const sv = serviceById[type], guide = photoGuides[type];
  const detail = guide || { title: '불편한 곳 가까이', text: '들뜬 밑판이나 어긋난 문짝처럼 고치고 싶은 부분을 정면에서 찍어주세요.', id: 'pipe-cutout' };
  const list = ['하루인테리어 사진 준비 목록' + (sv ? ' · ' + sv.label : ''), '1. 주방 전체 모습 — ' + wideShot, '2. ' + detail.title + ' — ' + detail.text].join('\n');
  const shots = [
    { n: '01', title: '주방 전체 모습', text: wideShot, src: photo('extended-kitchen', 'before', 'small'), alt: '수납장과 옆 공간까지 보이는 주방 전체 사진 예시' },
    { n: '02', title: detail.title, text: detail.text, src: photo(detail.id, 'before'), alt: detail.title + ' 촬영 예시' }
  ];

  return <main id="main" tabIndex="-1" className={s.page + ' ' + display.variable} data-photo-guide={type || 'all'}>
    <PremiumHero image={photo(detail.id, 'before')} ghost="PHOTO GUIDE" eyebrow={'하루인테리어 · ' + (sv ? sv.label + ' 사진 안내' : '사진 준비 안내')}
      title={['우리 주방,', '어떻게 찍을까요?']}
      crumb={<nav className="crumb" aria-label="현재 위치"><Link href="/">홈</Link><span aria-hidden="true">/</span><span>사진 준비 안내</span></nav>}>
      <p className={s.heroLead}>주방 전체 한 장, 불편한 곳 한 장. 두 장이면 시공 범위를 설명하기 쉬워요.</p>
      <nav className={s.filterRow} aria-label="분야별 사진 안내">
        <Link aria-current={!type ? 'page' : undefined} href="/guide">기본 안내</Link>
        {services.map(item => <Link aria-current={type === item.id ? 'page' : undefined} href={'/guide/' + item.id} key={item.id}>{item.short}</Link>)}
      </nav>
    </PremiumHero>

    <GlassZone>
      <section className={s.section} data-service-section="guide" aria-labelledby="guide-title">
        <div className={s.wrap}>
          <div className={s.split}>
            <div className={s.stickyCol}>
              <TitleCard as="p" kicker={sv ? sv.label : '사진 두 장'} title="Photo Guide" />
              <Mascot src="/premium/mascot-phone.png" width={482} height={640} className={s.guideMascot}
                alt="주방 사진이 담긴 휴대폰을 들고 엄지를 든 박근호 대표 캐릭터" bubble="두 장이면 충분해요" />
            </div>
            <div className={s.glass}>
              <h2 id="guide-title" className={s.title}>{sv ? sv.label + ' 사진' : '준비할 사진 두 장'}</h2>
              <p className={s.body}>아래 순서대로 찍어 두면 상담할 때 바로 보여주실 수 있어요. 목록을 복사해 메모에 붙여 두세요.</p>
              <div className={s.guideCopy}><CopyGuide text={list} /></div>
              {sv && <Link className={s.arrowLink} href={servicePath(sv)}><RollText text={sv.label + ' 시공 안내 보기'} /><Arrow /></Link>}
            </div>
          </div>
          <InView className={s.works} threshold={0.1}>
            {shots.map((shot, i) => <article key={shot.n} className={s.glass + ' ' + s.workGlass + ' ' + s.fade} style={{ transitionDelay: i * 0.08 + 's' }}>
              <div className={s.workImg}><img src={shot.src} width="640" height="420" alt={shot.alt} loading="lazy" decoding="async" /><span className={s.pairTag} data-after>{'PHOTO ' + shot.n}</span></div>
              <div className={s.workMeta}>
                <h3 className={s.workTitle}>{shot.title}</h3>
                <p className={s.workSummary}>{shot.text}</p>
              </div>
            </article>)}
          </InView>
        </div>
      </section>
    </GlassZone>
  </main>;
}
