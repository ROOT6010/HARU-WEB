'use client';

import { useEffect, useRef } from 'react';
import s from './premium.module.css';

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Writes the element's scroll progress (0..1) into the CSS variable --p.
export function useScrollVar(mode = 'through') {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { el.style.setProperty('--p', '1'); return; }
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p;
      if (mode === 'reveal') p = (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5);
      else if (mode === 'pin') p = -r.top / Math.max(1, r.height - vh);
      else p = (vh - r.top) / (vh + r.height);
      p = Math.min(1, Math.max(0, p));
      if (Math.abs(p - last) > 0.0005) { last = p; el.style.setProperty('--p', p.toFixed(4)); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode]);
  return ref;
}

export function Scrub({ mode = 'through', as: Tag = 'div', children, ...rest }) {
  const ref = useScrollVar(mode);
  return <Tag ref={ref} {...rest}>{children}</Tag>;
}

// Sets data-inview="true" once the element enters the viewport.
export function InView({ className, style, children, threshold = 0.2, as: Tag = 'div' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { el.dataset.inview = 'true'; return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.inview = 'true'; io.disconnect(); }
    }, { threshold, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return <Tag ref={ref} className={className} style={style} data-inview="false">{children}</Tag>;
}

// Grey to ink, one character at a time, as the paragraph scrolls in.
export function InkText({ lines, className, as: Tag = 'p' }) {
  const ref = useScrollVar('reveal');
  const total = lines.reduce((n, l) => n + l.length, 0);
  let i = 0;
  return <Tag ref={ref} className={s.ink + ' ' + (className || '')} style={{ '--n': total }}>
    <span className={s.srOnly}>{lines.join(' ')}</span>
    {lines.map((line, li) => <span key={li} className={s.inkLine} aria-hidden="true">
      {[...line].map((ch, ci) => {
        const idx = i++;
        return <span key={ci} className={s.inkChar} style={{ '--i': idx }}>{ch}</span>;
      })}
    </span>)}
  </Tag>;
}

// Title lines rising inside a mask, one after another.
export function RiseLines({ lines, className, as: Tag = 'h2', delay = 0, onLoad = false, id }) {
  const content = <Tag className={className} id={id}>
    {lines.map((l, i) => <span key={i} className={s.riseMask}>
      <span className={s.riseLine} style={{ transitionDelay: delay + i * 70 + 'ms', animationDelay: delay + i * 70 + 'ms' }}>{l}</span>
    </span>)}
  </Tag>;
  if (onLoad) return <div className={s.riseOnLoad}>{content}</div>;
  return <InView threshold={0.4}>{content}</InView>;
}

// Characters roll up one by one on hover.
export function RollText({ text, className }) {
  return <span className={s.roll + ' ' + (className || '')} aria-label={text}>
    {[...text].map((ch, i) => <span key={i} className={s.rollChar} aria-hidden="true"
      style={{ transitionDelay: i * 22 + 'ms' }} data-char={ch === ' ' ? ' ' : ch}>{ch === ' ' ? ' ' : ch}</span>)}
  </span>;
}
