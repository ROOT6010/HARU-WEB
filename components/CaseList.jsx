import Link from 'next/link';
import { services, cases, serviceById, servicePath, photo } from '../lib/portfolio.mjs';
import { InView } from './premium/Motion';
import { TitleCard, PhotoCtaCard, Arrow } from './premium/Blocks';
import { RollText } from './premium/Motion';
import { PremiumHero, GlassZone, ContactBand, CaseTile } from './premium/Shell';
import { display } from './premium/fonts';
import s from './premium/premium.module.css';

export default function CaseList({ type }) {
  const items = type ? cases.filter(item => item.service === type) : cases;
  const selected = serviceById[type];
  const guidePath = selected ? '/guide/' + selected.id : '/guide';
  const cover = selected ? selected.cover : 'extended-kitchen';
  const key = type || 'all';

  return <main id="main" tabIndex="-1" className={s.page + ' ' + display.variable} data-case-list={key}>
    <PremiumHero image={photo(cover)} imageSmall={photo(cover, 'after', 'small')} eyebrow={'하루인테리어 · ' + (selected?.label || '시공 사례')} title={['주방 시공 사례']}
      crumb={<nav className="crumb" aria-label="현재 위치"><Link href="/">홈</Link><span aria-hidden="true">/</span><span>시공 사례</span></nav>}>
      <p className={s.heroLead}>우리 집과 비슷한 주방을 골라 시공 전후를 살펴보세요.</p>
      <nav className={s.filterRow} aria-label="시공 분야별 사례">
        <Link href="/cases" aria-current={!type ? 'page' : undefined}>전체</Link>
        {services.map(sv => <Link key={sv.id} href={'/cases/category/' + sv.id} aria-current={type === sv.id ? 'page' : undefined}>{sv.short}</Link>)}
      </nav>
    </PremiumHero>

    <GlassZone>
      <section className={s.section} data-service-section="cases" aria-labelledby="list-title">
        <div className={s.wrap}>
          <div className={s.split}>
            <TitleCard as="p" kicker={selected?.label || '전체 사례'} title="Real Cases" />
            <div className={s.glass}>
              <h2 id="list-title" className={s.title}>{selected?.label || '전체 사례'}<span className={s.count}>{items.length}건</span></h2>
              {selected?.additional && <p className={s.body}>주방 리폼과 함께 진행한 싱크볼 교체예요.</p>}
              {selected
                ? <Link className={s.arrowLink} href={servicePath(selected)}><RollText text="작업 범위와 견적 기준 보기" /><Arrow /></Link>
                : <p className={s.body}>사진을 누르면 시공 전 모습과 달라진 점을 함께 볼 수 있어요.</p>}
            </div>
          </div>
          <InView className={s.works + ' ' + s.works3} threshold={0.05}>
            {items.map((item, i) => <CaseTile key={item.id} item={item} label={serviceById[item.service].label} delay={Math.min(i, 5) * 0.06} />)}
          </InView>
          <div className={s.ctaGap}>
            <PhotoCtaCard title="비슷한 주방이 있나요?" sub="사진 두 장으로 우리 집 범위를 먼저 설명드릴게요."
              href={guidePath} label="사진 준비 안내 보기" cta={'cases_' + key + '_guide_mid'} />
          </div>
        </div>
      </section>
    </GlassZone>

    <ContactBand href={guidePath} cta={'cases_' + key + '_guide_close'} label="사진 준비 안내 보기"
      title={<>사진 두 장이면<br />설명이 쉬워져요.</>} sub="주방 전체 모습 한 장, 불편한 곳 가까이 한 장이면 충분해요." />
  </main>;
}
