'use client';
import { useState } from 'react';
import Link from 'next/link';
import { photo } from '../lib/portfolio.mjs';

export default function CaseCompare({item, hero = false}) {
  const [stage,setStage] = useState('after');
  const isAfter = stage === 'after';
  const hasSmall = isAfter || item.id === 'extended-kitchen';
  return <figure className={'compare' + (hero ? ' heroCase' : '')}>
    <div className="compareImage">
      <img width="1200" height="900" src={photo(item.id,stage)}
        srcSet={hasSmall ? photo(item.id,stage,'small')+' 640w, '+photo(item.id,stage)+' 1200w' : undefined}
        sizes={hero?'(max-width: 760px) calc(100vw - 36px), 630px':'(max-width: 760px) calc(100vw - 36px), 760px'}
        fetchPriority={hero?'high':'auto'} alt={(isAfter?'시공 후. ':'시공 전. ')+(isAfter?item.afterText:item.beforeText)} />
    </div>
    <figcaption>
      {hero ? <Link className="caseTitle" href={'/cases/'+item.id}>{item.title}</Link> : <span className="compareLabel">시공 사진 비교</span>}
      <div className="switcher" role="group" aria-label="시공 사진 비교">
        {['before','after'].map(s => <button type="button" key={s} aria-pressed={stage===s} onClick={() => setStage(s)}>{s==='before'?'시공 전':'시공 후'}</button>)}
      </div>
    </figcaption>
  </figure>;
}
