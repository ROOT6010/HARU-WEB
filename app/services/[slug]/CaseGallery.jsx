'use client';

import { useState } from 'react';
import Link from 'next/link';
import { photo } from '../../../lib/portfolio.mjs';
import styles from './landing.module.css';
import s from '../../../components/premium/premium.module.css';
import { TitleCard } from '../../../components/premium/Blocks';

export default function CaseGallery({ items, categoryPath }) {
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState('after');
  const item = items[index];

  function move(by) {
    setIndex(current => (current + by + items.length) % items.length);
  }

  return <section id="cases" data-service-section="cases" className={s.section} aria-labelledby="proof-title">
    <div className={s.wrap}>
     <div className={s.split}>
      <TitleCard as="p" kicker={'하루인테리어 실제 시공 ' + items.length + '곳'} title="Before & After" />
      <div className={s.glass}>
      <div className={styles.galleryHead}>
        <div>
          <h2 id="proof-title" className={s.title}>같은 주방, 시공 전후.</h2>
        </div>
        <div className={styles.pager} role="group" aria-label="시공 현장 넘기기" data-haru-options>
          <button type="button" onClick={() => move(-1)} aria-label="이전 현장"><span aria-hidden="true">←</span></button>
          <span aria-hidden="true">{index + 1} <i>/</i> {items.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="다음 현장"><span aria-hidden="true">→</span></button>
        </div>
      </div>
      </div>
     </div>
      <div className={s.glass + ' ' + styles.galleryCard}>
      <div className={styles.comparison} data-stage={stage}>
        {['before', 'after'].map(side => {
          const after = side === 'after';
          const label = after ? '시공 후' : '시공 전';
          const hasSmall = after || item.id === 'extended-kitchen';
          return <figure key={side} className={styles.frame} data-side={side}>
            <img src={photo(item.id, side)}
              srcSet={hasSmall ? photo(item.id, side, 'small') + ' 640w, ' + photo(item.id, side) + ' 1200w' : undefined}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1199px) 46vw, 550px"
              width="1200" height="900" loading="lazy" alt={after ? item.afterText : item.beforeText} />
            <figcaption>{label}</figcaption>
          </figure>;
        })}
        <div className={styles.mobileSwitch} role="group" aria-label="시공 전후 사진 선택" data-haru-options>
          {['before', 'after'].map(side => <button key={side} type="button"
            aria-pressed={stage === side} onClick={() => setStage(side)}>{side === 'before' ? '시공 전' : '시공 후'}</button>)}
        </div>
      </div>
      <div className={styles.captionRow}>
        <div aria-live="polite" aria-atomic="true">
          <span className={styles.srOnly}>{items.length}개 중 {index + 1}번째 현장. </span>
          <Link className={styles.caseTitle} href={'/cases/' + item.id}>{item.title} <span aria-hidden="true">↗</span></Link>
        </div>
        <Link className={styles.archiveLink} href={categoryPath}>전체 {items.length}개 현장 <span aria-hidden="true">→</span></Link>
      </div>
      </div>
    </div>
  </section>;
}
