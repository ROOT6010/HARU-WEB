'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import styles from './workshop.module.css';

export default function WorkshopScroll({ children }) {
  const story = useRef(null);

  useEffect(() => {
    const track = story.current;
    const reveal = track.querySelector('[data-product-reveal]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wheel = window.matchMedia('(pointer: fine)');
    let scroller;
    let frame = 0;
    let near = true;

    function paint() {
      frame = 0;
      if (motion.matches) {
        track.style.removeProperty('--scroll');
        return;
      }
      const height = document.documentElement.clientHeight;
      const progress = (height - reveal.getBoundingClientRect().top) / Math.max(1, height * .85);
      track.style.setProperty('--scroll', Math.max(0, Math.min(1, progress)).toFixed(4));
    }
    function queue() {
      if (!motion.matches && near && !frame) frame = window.requestAnimationFrame(paint);
    }
    function configureMotion() {
      scroller?.destroy();
      scroller = undefined;
      if (!motion.matches && wheel.matches) {
        // Native anchor navigation retains the URL, keyboard focus and back-button behavior.
        scroller = new Lenis({ lerp: .14, wheelMultiplier: 1, autoRaf: true, anchors: false, stopInertiaOnNavigate: true });
      }
      paint();
    }
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) queue();
    }, { rootMargin: '100px' });

    observer.observe(track);
    configureMotion();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener('change', configureMotion);
    wheel.addEventListener('change', configureMotion);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener('change', configureMotion);
      wheel.removeEventListener('change', configureMotion);
      scroller?.destroy();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={story} className={styles.story} data-haru-workshop>{children}</div>;
}
