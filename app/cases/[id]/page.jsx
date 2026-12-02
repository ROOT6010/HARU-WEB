import Link from 'next/link';
import { notFound } from 'next/navigation';
import CaseCompare from '../../../components/CaseCompare';
import { cases, caseById, serviceById, servicePath, photo } from '../../../lib/portfolio.mjs';
import { InView, RollText } from '../../../components/premium/Motion';
import { TitleCard, PhotoCtaCard, Arrow, CameraIcon } from '../../../components/premium/Blocks';
import { PremiumHero, GlassZone, ContactBand, CaseTile } from '../../../components/premium/Shell';
import { display } from '../../../components/premium/fonts';
import s from '../../../components/premium/premium.module.css';

export const dynamicParams = false;
export function generateStaticParams() { return cases.map(item => ({ id: item.id })); }
export async function generateMetadata({ params }) {
  const { id } = await params;
  const item = caseById[id];
  if (!item) return {};
  return { title: item.title, description: item.afterText, alternates: { canonical: '/cases/' + id }, openGraph: { title: item.title + ' | 하루인테리어', description: item.afterText, images: [{ url: photo(id), alt: item.afterText }] } };
}

export default async function CaseDetail({ params }) {
  const { id } = await params;
  const item = caseById[id];
  if (!item) notFound();
  const service = serviceById[item.service];
  const categoryPath = '/cases/category/' + service.id;
  const guidePath = '/guide/' + service.id;
  const related = cases.filter(c => c.service === service.id && c.id !== item.id).slice(0, 3);

  return <main id="main" tabIndex="-1" className={s.page + ' ' + display.variable} data-case-id={item.id} data-service-id={service.id}>
    <PremiumHero image={photo(item.id)} imageSmall={photo(item.id, 'after', 'small')} eyebrow={'하루인테리어 · ' + service.label} title={[item.title]}
      crumb={<nav className="crumb" aria-label="현재 위치"><Link href="/">홈</Link><span aria-hidden="true">/</span><Link href="/cases">시공 사례</Link><span aria-hidden="true">/</span><Link href={categoryPath}>{service.label}</Link></nav>}>
      <p className={s.heroLead}>{item.afterText}</p>
      <div className={s.btnRow} style={{ marginTop: 20 }}>
        <Link className={s.btnPrimary} href={guidePath} data-cta={'case_' + item.id + '_guide_hero'}><CameraIcon />이 시공에 필요한 사진 보기</Link>
        <a className={s.btnDark} href="#compare"><RollText text="시공 전후 보기" /><Arrow /></a>
      </div>
    </PremiumHero>

    <GlassZone>
      <section id="compare" className={s.section} data-service-section="cases" aria-label="시공 전후 비교">
        <div className={s.wrap}>
          <div className={s.split}>
            <TitleCard as="p" kicker="시공 전후" title="Before & After" />
            <div className={s.glass + ' ' + s.detailCompare}><CaseCompare item={item} /></div>
          </div>
          <InView className={s.stageCards} threshold={0.2}>
            <div className={s.glass + ' ' + s.fade}>
              <p className={s.kicker + ' ' + s.kickerDark}>시공 전</p>
              <h2 className={s.title}>어떤 상태였나요?</h2>
              <p className={s.body}>{item.beforeText}</p>
            </div>
            <div className={s.glass + ' ' + s.fade} style={{ transitionDelay: '0.08s' }}>
              <p className={s.kicker}>시공 후</p>
              <h2 className={s.title}>어떻게 달라졌나요?</h2>
              <p className={s.body}>{item.afterText}</p>
              <Link className={s.arrowLink} href={servicePath(service)}><RollText text={service.label + ' 작업 범위 보기'} /><Arrow /></Link>
            </div>
          </InView>
          <div className={s.ctaGap}>
            <PhotoCtaCard title="우리 집도 이렇게 될까요?" sub={'사진 두 장이면 ' + service.short + ' 범위를 먼저 설명드릴 수 있어요.'}
              href={guidePath} label="촬영 예시 보기" cta={'case_' + item.id + '_guide_mid'} />
          </div>
        </div>
      </section>

      {related.length > 0 && <section className={s.section} aria-labelledby="related-title">
        <div className={s.wrap}>
          <div className={s.split}>
            <TitleCard as="p" kicker={service.label} title="More Cases" />
            <div className={s.glass}>
              <h2 id="related-title" className={s.title}>같은 분야의 다른 사례</h2>
              <Link className={s.arrowLink} href={categoryPath}><RollText text={service.short + ' 전체 보기'} /><Arrow /></Link>
            </div>
          </div>
          <InView className={s.works + ' ' + s.works3} threshold={0.05}>
            {related.map((c, i) => <CaseTile key={c.id} item={c} label={service.label} delay={i * 0.06} />)}
          </InView>
        </div>
      </section>}
    </GlassZone>

    <ContactBand href={guidePath} cta={'case_' + item.id + '_guide_close'} label={service.short + ' 촬영 예시 보기'}
      title={<>우리 주방은<br />어떻게 찍을까요?</>} sub="전체 모습과 불편한 곳, 사진 두 장을 준비하는 방법이에요." />
  </main>;
}
