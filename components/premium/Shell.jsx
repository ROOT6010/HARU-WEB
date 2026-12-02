import Link from 'next/link';
import { Scrub, RiseLines, RollText } from './Motion';
import { Arrow, CameraIcon, ContactButtons, Star } from './Blocks';
import { phone } from '../../lib/brand.mjs';
import { photo } from '../../lib/portfolio.mjs';
import s from './premium.module.css';

// Shorter premium hero for listing/detail pages: photo under fog, yellow orbs, textured title.
export function PremiumHero({ image, imageSmall, eyebrow, title, crumb, children, ghost = 'HARU CASES' }) {
  return <Scrub as="section" data-service-section="hero" data-premium-hero className={s.hero + ' ' + s.heroCompact} aria-labelledby="hero-title">
    <div className={s.heroBg}>
      <img src={image} srcSet={imageSmall ? imageSmall + ' 640w, ' + image + ' 1200w' : undefined} sizes="100vw" alt="" width="1200" height="900" fetchPriority="high" decoding="async" className={s.heroBgImg} />
    </div>
    <span className={s.orb + ' ' + s.orbA} aria-hidden="true" />
    <span className={s.orb + ' ' + s.orbB} aria-hidden="true" />
    <span className={s.orb + ' ' + s.orbC} aria-hidden="true" />
    <span className={s.grain} aria-hidden="true" />
    <div className={s.heroTrail} />
    <p className={s.heroGhost} aria-hidden="true">{ghost}</p>
    <div className={s.wrap + ' ' + s.heroInner}>
      {crumb && <div className={s.heroCrumb + ' ' + s.heroFade}>{crumb}</div>}
      <p className={s.heroEyebrow + ' ' + s.heroFade}>{eyebrow}</p>
      <RiseLines onLoad as="h1" id="hero-title" className={s.heroTitle} lines={title} />
      {children && <div className={s.heroGlass + ' ' + s.heroFade} style={{ animationDelay: '0.3s' }}>{children}</div>}
    </div>
  </Scrub>;
}

// Body area: orbs drift behind the frosted cards.
export function GlassZone({ children }) {
  return <Scrub className={s.glassZone}>
    <div className={s.ambient} aria-hidden="true">
      <div className={s.ambientSticky}>
        <span className={s.ambientOrb + ' ' + s.ambientOrb1} />
        <span className={s.ambientOrb + ' ' + s.ambientOrb2} />
        <span className={s.ambientOrb + ' ' + s.ambientOrb3} />
        <span className={s.grain} />
      </div>
    </div>
    {children}
  </Scrub>;
}

// Dark closing band with the waving owner character.
export function ContactBand({ href, cta, title, sub, label }) {
  return <Scrub as="section" data-service-section="guide" className={s.contact} aria-labelledby="contact-title">
    <Star className={s.contactStar} />
    <div className={s.contactMascot}>
      <img src="/premium/mascot-wave.png" alt="노란 공구함을 들고 손을 흔드는 박근호 대표 캐릭터" width="482" height="640" loading="lazy" decoding="async" />
    </div>
    <div className={s.wrap} style={{ position: 'relative' }}>
      <Link href={href} className={s.contactBig} aria-label={label} data-cta={cta + '_title'}><RollText text="PHOTO GUIDE" /></Link>
      <div className={s.split}>
        <p className={s.labelSmall} style={{ color: 'rgba(255,255,255,0.7)' }}>전화 · 문자 상담 {phone}</p>
        <div>
          <h2 id="contact-title" className={s.contactTitle}>{title}</h2>
          <p className={s.contactSub}>{sub}</p>
          <ContactButtons tone="dark" cta={cta} />
          <Link href={href} className={s.contactGuide} data-cta={cta}><CameraIcon />{label}</Link>
        </div>
      </div>
    </div>
  </Scrub>;
}

// Glass case card: after photo + service tag + title.
export function CaseTile({ item, label, delay = 0 }) {
  return <Link href={'/cases/' + item.id} className={s.work + ' ' + s.glass + ' ' + s.workGlass + ' ' + s.fade} style={{ transitionDelay: delay + 's' }}>
    <div className={s.workImg}>
      <img src={photo(item.id, 'after', 'small')} width="640" height="420" alt="" loading="lazy" decoding="async" />
      <span className={s.pairTag} data-after>AFTER</span>
    </div>
    <div className={s.workMeta}>
      <span className={s.tag}>{label}</span>
      <h3 className={s.workTitle}>{item.title}</h3>
      <span className={s.arrowLink + ' ' + s.workMore}><RollText text="VIEW CASE" /><Arrow /></span>
    </div>
  </Link>;
}

// Glass service card: product image + label + one line.
export function ServiceTile({ service, image, width, height, line, delay = 0 }) {
  return <Link href={'/services/' + service.slug} className={s.work + ' ' + s.glass + ' ' + s.workGlass + ' ' + s.fade} style={{ transitionDelay: delay + 's' }} data-cta={'home_service_' + service.id}>
    <div className={s.workImg + ' ' + s.serviceImg}>
      <img src={image} width={width} height={height} alt="" loading="lazy" decoding="async" />
    </div>
    <div className={s.workMeta}>
      <span className={s.tag}>{service.additional ? '추가 시공' : 'SERVICE'}</span>
      <h3 className={s.workTitle}>{service.label}</h3>
      <p className={s.workSummary}>{line}</p>
      <span className={s.arrowLink + ' ' + s.workMore}><RollText text="VIEW SERVICE" /><Arrow /></span>
    </div>
  </Link>;
}
