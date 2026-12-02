import Link from 'next/link';
import CaseCompare from '../components/CaseCompare';
import { caseById, services, serviceById, photo } from '../lib/portfolio.mjs';
import { landings } from '../lib/service-landings.mjs';
import { Scrub, RiseLines, RollText, InView, InkText } from '../components/premium/Motion';
import { Arrow, CameraIcon, TitleCard, Mascot, PhotoCtaCard } from '../components/premium/Blocks';
import { GlassZone, ContactBand, CaseTile, ServiceTile } from '../components/premium/Shell';
import { display } from '../components/premium/fonts';
import s from '../components/premium/premium.module.css';

export const metadata = { alternates: { canonical: '/' } };

const featured = ['three-drawers', 'pipe-cutout', 'white-doors'];

export default function Home() {
  return <main id="main" tabIndex="-1" className={s.page + ' ' + display.variable} data-home>

    {/* HERO */}
    <Scrub as="section" data-service-section="hero" data-premium-hero className={s.hero} aria-labelledby="hero-title">
      <div className={s.heroBg}>
        <img src={photo('extended-kitchen')} srcSet={photo('extended-kitchen', 'after', 'small') + ' 640w, ' + photo('extended-kitchen') + ' 1200w'} sizes="100vw" alt="" width="1200" height="900" fetchPriority="high" decoding="async" className={s.heroBgImg} />
      </div>
      <span className={s.orb + ' ' + s.orbA} aria-hidden="true" />
      <span className={s.orb + ' ' + s.orbB} aria-hidden="true" />
      <span className={s.orb + ' ' + s.orbC} aria-hidden="true" />
      <span className={s.grain} aria-hidden="true" />
      <div className={s.heroTrail} />
      <p className={s.heroGhost} aria-hidden="true">HARU INTERIOR</p>
      <div className={s.wrap + ' ' + s.heroInner}>
        <p className={s.heroEyebrow + ' ' + s.heroFade}>싱크대 수리 · 주방 부분 리폼</p>
        <RiseLines onLoad as="h1" id="hero-title" className={s.heroTitle} lines={['우리 집 주방,', '필요한 곳만 새롭게.']} />
        <p className={s.heroEn + ' ' + s.heroFade} style={{ animationDelay: '0.25s' }}>Fix the part, keep the kitchen.</p>
        <div className={s.heroGlass + ' ' + s.heroFade} style={{ animationDelay: '0.35s' }}>
          <p className={s.heroSub}>물 먹은 싱크대 밑판부터 식기세척기 자리까지. 우리 집과 비슷한 주방의 시공 전후를 비교해 보세요.</p>
          <div className={s.btnRow}>
            <a className={s.btnPrimary} href="#services" data-cta="home_services_hero">시공 분야 고르기</a>
            <Link className={s.btnDark} href="/cases" data-cta="home_cases_hero"><RollText text="시공 전후 보기" /><Arrow /></Link>
          </div>
        </div>
      </div>
      <div className={s.scrollCue} aria-hidden="true">SCROLL <span /></div>
    </Scrub>

    <GlassZone>
      {/* SERVICES — mascot #1 asks what's wrong */}
      <section id="services" className={s.section} data-service-section="services" aria-labelledby="services-title">
        <div className={s.wrap}>
          <div className={s.split}>
            <div className={s.stickyCol}>
              <TitleCard as="p" kicker="시공 분야" title="Services" />
            </div>
            <div className={s.glass}>
              <RiseLines id="services-title" className={s.title} lines={['주방 어디를 고칠까요?']} />
              <InView><p className={s.body + ' ' + s.fade}>장 전체를 바꾸지 않아도 돼요. 불편한 곳을 고르면 그 시공의 범위와 실제 사례를 보여드려요.</p></InView>
              <Mascot src="/premium/mascot-diagnose.png" width={640} height={482} className={s.mascotDiagnose}
                alt="손전등을 들고 싱크대 하부장 안을 살펴보는 박근호 대표 캐릭터" bubble="어디가 불편하세요?" />
            </div>
          </div>
          <InView className={s.works + ' ' + s.works3} threshold={0.05}>
            {services.map((sv, i) => {
              const { image, width, height } = landings[sv.id].reveal;
              return <ServiceTile key={sv.id} service={sv} image={'/workshop/' + image + '.webp'} width={width} height={height}
                line={sv.additional ? '주방 리폼과 함께하는 추가 시공' : sv.detail} delay={i * 0.06} />;
            })}
          </InView>
        </div>
      </section>

      {/* BEFORE & AFTER */}
      <section className={s.section} data-service-section="cases" aria-labelledby="cases-title">
        <div className={s.wrap}>
          <div className={s.split}>
            <div className={s.stickyCol}>
              <TitleCard as="p" kicker="실제 시공 전후" title="Before & After" />
              <div className={s.glass}>
                <h2 id="cases-title" className={s.title}>같은 주방, 시공 전후.</h2>
                <Link className={s.arrowLink} href="/cases"><RollText text="사례 전체 보기" /><Arrow /></Link>
              </div>
            </div>
            <div className={s.glass + ' ' + s.detailCompare}><CaseCompare hero item={caseById['extended-kitchen']} /></div>
          </div>
          <InView className={s.works + ' ' + s.works3} threshold={0.05}>
            {featured.map((id, i) => <CaseTile key={id} item={caseById[id]} label={serviceById[caseById[id].service].label} delay={i * 0.06} />)}
          </InView>
          <div className={s.ctaGap}>
            <PhotoCtaCard title="사진 두 장이면 충분해요" sub="주방 전체 한 장, 불편한 곳 한 장. 찍는 방법부터 알려드려요."
              href="/guide" label="사진 준비 안내 보기" cta="home_guide_mid" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className={s.section} data-service-section="about" aria-label="하루인테리어 소개">
        <div className={s.wrap + ' ' + s.split}>
          <div className={s.stickyCol}>
            <TitleCard as="p" kicker="하루인테리어 박근호입니다" title="About" />
            <figure className={s.glass + ' ' + s.portraitCard}>
              <img src="/brand/park-geunho.webp" alt="하루인테리어 박근호 대표" width="580" height="680" loading="lazy" decoding="async" />
              <figcaption>박근호 · 하루인테리어 대표</figcaption>
            </figure>
          </div>
          <div className={s.glass}>
            <InkText as="h2" className={s.quote} lines={['“느리더라도', '정직하게 가자.”']} />
            <p className={s.body}>금속 인테리어 현장에서 시작해 라인인테리어 팀장으로 일했습니다. 10여 년 현장을 거쳐 지금은 싱크대 수리와 주방 리폼에 집중하고 있어요.</p>
            <div className={s.btnRow}>
              <Link className={s.btnPrimary} href="/guide" data-cta="home_guide_about"><CameraIcon />우리 주방 사진 준비</Link>
            </div>
          </div>
        </div>
      </section>
    </GlassZone>

    <ContactBand href="/guide" cta="home_guide_close" label="사진 준비 안내 보기"
      title={<>우리 주방은<br />어떻게 찍을까요?</>} sub="전체 모습과 불편한 곳, 사진 두 장을 준비하는 방법이에요." />
  </main>;
}
