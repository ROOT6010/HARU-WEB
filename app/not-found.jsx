import Link from 'next/link';
import { photo } from '../lib/portfolio.mjs';
import { PremiumHero } from '../components/premium/Shell';
import { display } from '../components/premium/fonts';
import s from '../components/premium/premium.module.css';

export default function NotFound() {
  return <main id="main" tabIndex="-1" className={s.page + ' ' + display.variable}>
    <PremiumHero image={photo('extended-kitchen')} imageSmall={photo('extended-kitchen', 'after', 'small')} ghost="404" eyebrow="하루인테리어" title={['페이지를 찾을 수 없어요.']}>
      <p className={s.heroLead}>시공 사례에서 원하시는 주방을 찾아보세요.</p>
      <div className={s.btnRow} style={{ marginTop: 20 }}><Link href="/cases" className={s.btnPrimary}>시공 사례 보기</Link></div>
    </PremiumHero>
  </main>;
}
