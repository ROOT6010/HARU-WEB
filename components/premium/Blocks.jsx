'use client';

// Shared premium blocks (ported from the Restory premium landing skill).
import Link from 'next/link';
import { InView } from './Motion';
import s from './premium.module.css';
import { phone, phoneHref, smsHref } from '../../lib/brand.mjs';

export function Arrow() {
  return <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>;
}

export function PhoneIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />
  </svg>;
}

export function MessageIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z" />
    <path d="M8.5 9.5h7M8.5 12.5h4.5" />
  </svg>;
}

// 전화 상담 + 문자 상담 buttons. tone="light" on glass/white, tone="dark" on the dark band.
export function ContactButtons({ tone = 'light', cta = 'contact', className = '' }) {
  const call = tone === 'dark' ? s.btnOnBlue : s.btnPrimary;
  const text = tone === 'dark' ? s.btnGhost : s.btnLine;
  return <div className={s.btnRow + ' ' + className}>
    <a href={phoneHref} className={call} data-cta={cta + '_call'} aria-label={'전화 상담 ' + phone}><PhoneIcon />전화 상담</a>
    <a href={smsHref} className={text} data-cta={cta + '_sms'} aria-label={'문자 상담 ' + phone}><MessageIcon />문자 상담</a>
  </div>;
}

export function CameraIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.4-2h5l1.4 2h1.6A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z" />
    <circle cx="12" cy="12.5" r="3.5" />
  </svg>;
}

export function Star({ className }) {
  return <svg className={className} viewBox="0 0 200 200" aria-hidden="true"><g fill="#fff">
    {[0, 60, 120].map(deg => <path key={deg} transform={'rotate(' + deg + ' 100 100)'}
      d="M100 0 C104 60 104 60 100 100 C96 60 96 60 100 0 Z M100 200 C96 140 96 140 100 100 C104 140 104 140 100 200 Z" />)}
  </g></svg>;
}

// Diagram that splits into RGB on entry, then glitches briefly on a loop.
export function GlitchDiagram({ label, shapes }) {
  return <InView threshold={0.35} className={s.glitch}>
    <svg className={s.venn} viewBox="0 0 400 380" role="img" aria-label={label}>{shapes}</svg>
    {[s.glitchR, s.glitchG, s.glitchB].map(c => <svg key={c} className={s.venn + ' ' + s.glitchLayer + ' ' + c} viewBox="0 0 400 380" aria-hidden="true">{shapes}</svg>)}
  </InView>;
}

export function VennShapes({ top, left, right, core }) {
  return <>
    <circle cx="200" cy="130" r="112" pathLength={1} />
    <circle cx="132" cy="246" r="112" pathLength={1} />
    <circle cx="268" cy="246" r="112" pathLength={1} />
    <circle className={s.core} cx="200" cy="208" r="40" />
    <text x="200" y="78" textAnchor="middle" className={s.en}>{top[0]}</text>
    <text x="200" y="100" textAnchor="middle">{top[1]}</text>
    <text x="92" y="292" textAnchor="middle" className={s.en}>{left[0]}</text>
    <text x="92" y="314" textAnchor="middle">{left[1]}</text>
    <text x="308" y="292" textAnchor="middle" className={s.en}>{right[0]}</text>
    <text x="308" y="314" textAnchor="middle">{right[1]}</text>
    <text x="200" y="213" textAnchor="middle" className={s.coreText}>{core}</text>
  </>;
}

// Clay owner character with an optional speech bubble.
export function Mascot({ src, alt, width, height, className, bubble }) {
  return <InView className={s.mascot + ' ' + (className || '')} threshold={0.3}>
    {bubble && <p className={s.bubble}>{bubble}</p>}
    <div className={s.mascotFig}><img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" /></div>
  </InView>;
}

// "● Korean kicker + big title" on a glass card (plain header on mobile).
export function TitleCard({ kicker, title, as: Tag = 'h2', id }) {
  return <InView className={s.glass + ' ' + s.titleCard} threshold={0.3}>
    <p className={s.kicker + ' ' + s.fade}>{kicker}</p>
    <Tag id={id} className={s.cardTitle + ' ' + s.fade} style={{ transitionDelay: '0.08s' }}>{title}</Tag>
  </InView>;
}

// Photo CTA card: owner with phone + one line + button.
export function PhotoCtaCard({ title, sub, href, label, cta }) {
  return <InView className={s.glass + ' ' + s.ctaCard} threshold={0.3}>
    <div className={s.ctaMascot}>
      <img src="/premium/mascot-phone.png" alt="주방 사진이 담긴 휴대폰을 들고 엄지를 든 박근호 대표 캐릭터" width="482" height="640" loading="lazy" decoding="async" />
    </div>
    <div className={s.ctaText}>
      <p className={s.ctaTitle}>{title}</p>
      <p className={s.ctaSub}>{sub}</p>
    </div>
    <div className={s.ctaBtns}>
      <ContactButtons cta={cta} className={s.ctaBtnRow} />
      <Link href={href} className={s.ctaGuide} data-cta={cta}><CameraIcon />{label}</Link>
    </div>
  </InView>;
}
