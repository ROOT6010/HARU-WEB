import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cases, caseById, photo, services, serviceById, serviceBySlug, servicePath } from '../../../lib/portfolio.mjs';
import { landings } from '../../../lib/service-landings.mjs';
import { photoGuides } from '../../../lib/guide.mjs';
import { Scrub, RiseLines, RollText, InView } from '../../../components/premium/Motion';
import { Arrow, CameraIcon, ContactButtons, Star, TitleCard, PhotoCtaCard } from '../../../components/premium/Blocks';
import { phone } from '../../../lib/brand.mjs';
import { display } from '../../../components/premium/fonts';
import s from '../../../components/premium/premium.module.css';
import CaseGallery from './CaseGallery';
import ScopePicker from './ScopePicker';
import Inspection from './Inspection';
import styles from './landing.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const service = serviceBySlug[(await params).slug];
  if (!service) return {};
  const offer = landings[service.id];
  const description = offer.headline.join(' ') + ' ' + offer.reveal.lines.join(' ');
  return {
    title: service.label, description,
    alternates: { canonical: servicePath(service) },
    openGraph: {
      type: 'website', locale: 'ko_KR', siteName: '하루인테리어',
      title: service.label + ' | 하루인테리어', description, url: servicePath(service),
      images: [{ url: photo(service.cover), alt: caseById[service.cover].afterText }]
    }
  };
}

export default async function ServiceLanding({ params }) {
  const service = serviceBySlug[(await params).slug];
  if (!service) notFound();
  const offer = landings[service.id];
  const { reveal } = offer;
  const guidePath = '/guide/' + service.id;
  const guide = photoGuides[service.id];
  const items = [caseById[service.cover], ...cases.filter(item => item.service === service.id && item.id !== service.cover)];

  return <main id="main" tabIndex="-1" className={s.page + ' ' + styles.page + ' ' + display.variable} data-haru-service={service.id} data-service-id={service.id}>
    <noscript><style>{'[data-haru-options]{display:none!important} #cases figure[data-side],#cases figcaption{display:block!important}'}</style></noscript>

    {/* HERO — warm photo under fog, yellow orbs, grainy textured headline */}
    <Scrub as="section" data-service-section="hero" data-premium-hero className={s.hero} aria-labelledby="hero-title">
      <div className={s.heroBg}>
        <img src={photo(service.cover)} srcSet={photo(service.cover, 'after', 'small') + ' 640w, ' + photo(service.cover) + ' 1200w'} sizes="100vw" alt="" width="1200" height="900" fetchPriority="high" decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <span className={s.orb + ' ' + s.orbA} aria-hidden="true" />
      <span className={s.orb + ' ' + s.orbB} aria-hidden="true" />
      <span className={s.orb + ' ' + s.orbC} aria-hidden="true" />
      <span className={s.grain} aria-hidden="true" />
      <div className={s.heroTrail} />
      <p className={s.heroGhost} aria-hidden="true">HARU INTERIOR</p>

      <div className={s.wrap + ' ' + s.heroInner}>
        <p className={s.heroEyebrow + ' ' + s.heroFade}>{service.additional ? '주방 리폼 추가 시공' : '하루인테리어'} · {service.label}</p>
        <RiseLines onLoad as="h1" id="hero-title" className={s.heroTitle} lines={offer.headline} />
        <p className={s.heroEn + ' ' + s.heroFade} style={{ animationDelay: '0.25s' }}>Fix the part, keep the kitchen.</p>

        <div className={s.heroGlass + ' ' + s.heroFade} style={{ animationDelay: '0.35s' }}>
          <p className={s.heroSub}>{reveal.lines.join(' ')}</p>
          <div className={s.btnRow}>
            <Link href={guidePath} className={s.btnPrimary} data-cta={service.id + '_guide_hero'}>
              <CameraIcon />우리 집 사진 준비
            </Link>
            <a href="#cases" className={s.btnDark} data-cta={service.id + '_cases_hero'}>
              <RollText text="실제 시공 전후 보기" /><Arrow />
            </a>
          </div>
          <p className={s.heroHint}>사진 두 장이면 교체 범위를 먼저 설명드릴 수 있어요. 최종 범위는 현장에서 확인해요.</p>
        </div>
      </div>
      <div className={s.scrollCue} aria-hidden="true">SCROLL <span /></div>
    </Scrub>

    {/* Body: drifting orbs behind frosted cards */}
    <Scrub className={s.glassZone}>
      <div className={s.ambient} aria-hidden="true">
        <div className={s.ambientSticky}>
          <span className={s.ambientOrb + ' ' + s.ambientOrb1} />
          <span className={s.ambientOrb + ' ' + s.ambientOrb2} />
          <span className={s.ambientOrb + ' ' + s.ambientOrb3} />
          <span className={s.grain} />
        </div>
      </div>

      <section id="panel" data-product-reveal data-service-section="product" className={s.section} aria-labelledby="panel-title">
        <div className={s.wrap + ' ' + s.split}>
          <TitleCard as="p" kicker={service.label} title="The Fix" />
          <div className={s.glass}>
            <RiseLines id="panel-title" className={s.title} lines={reveal.title} />
            <InView><p className={s.body + ' ' + s.fade}>{reveal.lines.join(' ')}</p></InView>
            <figure className={styles.board}>
              <img src={reveal.imageSrc || '/workshop/' + reveal.image + '.webp'} alt={reveal.alt} width={reveal.width} height={reveal.height} loading="lazy" decoding="async" />
              <figcaption>{reveal.caption}</figcaption>
            </figure>
            <div className={s.btnRow}>
              <a className={s.btnDark} href="#cases"><RollText text="실제 시공 전후 보기" /><Arrow /></a>
              <a className={s.arrowLink} href="#estimate"><RollText text={offer.action} /><Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <CaseGallery key={'cases-' + service.id} items={items} categoryPath={'/cases/category/' + service.id} />
      <Inspection service={service} inspection={offer.inspection} />
      <ScopePicker key={'scope-' + service.id} serviceLabel={service.label} question={offer.question}
        situations={offer.situations} guidePath={guidePath} />

      <div className={s.wrap}>
        <PhotoCtaCard title="사진 두 장이면 충분해요" sub={'어떻게 찍으면 되는지 ' + service.short + ' 예시로 먼저 보여드려요.'}
          href={guidePath} label="촬영 예시 보기" cta={service.id + '_guide_mid'} />
      </div>

      <section id="faq" data-service-section="faq" className={s.section} aria-labelledby="faq-title">
        <div className={s.wrap + ' ' + s.split}>
          <TitleCard as="p" kicker="자주 묻는 질문" title="FAQ" />
          <div className={s.glass}>
            <h2 id="faq-title" className={s.title}>자주 묻는 질문</h2>
            <div className={styles.questions}>{offer.faqs.map(([q, a]) => <details key={q}>
              <summary>{q}<span aria-hidden="true" /></summary><p>{a}</p>
            </details>)}</div>
          </div>
        </div>
      </section>
    </Scrub>

    {/* Closing band — owner waving */}
    <Scrub as="section" id="photo-guide" data-service-section="guide" className={s.contact} aria-labelledby="guide-title">
      <Star className={s.contactStar} />
      <div className={s.contactMascot}>
        <img src="/premium/mascot-wave.png" alt="노란 공구함을 들고 손을 흔드는 박근호 대표 캐릭터" width="482" height="640" loading="lazy" decoding="async" />
      </div>
      <div className={s.wrap} style={{ position: 'relative' }}>
        <Link href={guidePath} className={s.contactBig} aria-label={service.short + ' 촬영 예시 보기'} data-cta={service.id + '_guide_close_title'}>
          <RollText text="PHOTO GUIDE" />
        </Link>
        <div className={s.split}>
          <p className={s.labelSmall} style={{ color: 'rgba(255,255,255,0.7)' }}>전화 · 문자 상담 {phone}</p>
          <div>
            <h2 id="guide-title" className={s.contactTitle}>사진 두 장이면<br />설명이 쉬워져요.</h2>
            <div className={styles.guidePhotos}>
              <figure><img src={photo('extended-kitchen', 'before', 'small')} width="640" height="420" loading="lazy" alt="수납장과 조리대 옆 공간이 함께 보이는 주방 전경" /><figcaption>주방 전체 모습</figcaption></figure>
              <figure><img src={photo(guide.id, 'before')} width="640" height="420" loading="lazy" alt={guide.title + ' 촬영 예시'} /><figcaption>{guide.title}</figcaption></figure>
            </div>
            <ContactButtons tone="dark" cta={service.id + '_close'} className={s.contactBtnsTop} />
            <Link href={guidePath} data-cta={service.id + '_guide_close'} className={s.contactGuide}><CameraIcon />{service.short} 촬영 예시 보기</Link>
          </div>
        </div>
      </div>
    </Scrub>

    <nav aria-label="다른 시공 분야" className={styles.related}>
      <div className={styles.wrap}><p>다른 시공 분야</p>
        {offer.related.map(id => <Link key={id} href={servicePath(serviceById[id])}>{serviceById[id].label} <span aria-hidden="true">↗</span></Link>)}
      </div>
    </nav>
  </main>;
}
