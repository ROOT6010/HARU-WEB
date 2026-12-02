'use client';

import { useState } from 'react';
import Link from 'next/link';
import CopyGuide from '../../../components/CopyGuide';
import { caseById, photo } from '../../../lib/portfolio.mjs';
import styles from './landing.module.css';
import s from '../../../components/premium/premium.module.css';

export default function ScopePicker({ serviceLabel, question, situations, guidePath }) {
  const [index, setIndex] = useState(0);
  const selected = situations[index];
  const item = caseById[selected.caseId];
  const checklist = [
    serviceLabel, selected.label, selected.scope, '',
    ...selected.shots.map((shot, i) => '사진 ' + (i + 1) + '. ' + shot)
  ].join('\n');

  return <section id="estimate" data-service-section="scope" className={s.section} aria-labelledby="finder-title">
    <div className={s.wrap + ' ' + s.split}>
      <div className={s.glass + ' ' + styles.choiceArea}>
        <p className={s.kicker}>우리 집 시공 범위</p>
        <h2 id="finder-title" className={s.title}>{question}</h2>
        <fieldset className={styles.choices} data-haru-options>
          <legend className={styles.srOnly}>우리 집과 가까운 항목 하나 선택</legend>
          {situations.map((option, i) => <label className={styles.choice} key={option.label}>
            <input type="radio" name="situation" checked={i === index} onChange={() => setIndex(i)} aria-controls="scope" />
            <span className={styles.choiceText}>{option.label}</span><span className={styles.radioMark} aria-hidden="true" />
          </label>)}
        </fieldset>
        <noscript><p><a href={guidePath}>품목별 사진 준비 안내 보기 →</a></p></noscript>
      </div>
      <article className={s.glass + ' ' + styles.result} id="scope" aria-labelledby="scope-title">
        <p className={styles.resultLabel}>먼저 확인할 범위</p>
        <div aria-live="polite" aria-atomic="true">
          <h3 id="scope-title">{selected.scope}</h3>
          <p className={styles.resultDetail}>{selected.detail}</p>
        </div>
        <Link className={styles.match} href={'/cases/' + item.id}>
          <img src={photo(item.id, 'after', 'small')} width="80" height="64" alt="" loading="lazy" />
          <span><small>참고할 시공 전후</small><strong>{item.title}</strong></span>
          <span className={styles.matchArrow} aria-hidden="true">↗</span>
        </Link>
        <div id="photos" className={styles.shots}>
          <h4>준비할 사진 2장</h4>
          <ol role="list">{selected.shots.map((shot, i) => <li key={shot}>
            <span className={styles.shotNumber} aria-hidden="true">{i + 1}</span><span>{shot}</span>
          </li>)}</ol>
          <div data-haru-options><CopyGuide key={selected.label} text={checklist} /></div>
        </div>
      </article>
    </div>
  </section>;
}
