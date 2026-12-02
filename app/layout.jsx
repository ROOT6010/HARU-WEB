import Link from 'next/link';
import Header from '../components/Header';
import Brand from '../components/Brand';
import { name, description, phone, phoneHref, smsHref } from '../lib/brand.mjs';
import './globals.css';

const origin = process.env.SITE_ORIGIN || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL : 'https://haru-kitchen.vercel.app');
export const metadata = {
  metadataBase:new URL(origin),
  title:{default:name+' | 싱크대 수리 · 주방 리폼',template:'%s | '+name},
  description,openGraph:{type:'website',locale:'ko_KR',siteName:name,title:name+' | 싱크대 수리 · 주방 리폼',description,images:[{url:'/photos/extended-kitchen-after.webp',alt:'하루인테리어가 상판과 하부장을 연장한 주방'}]}
};
export const viewport = {width:'device-width',initialScale:1,themeColor:'#ffffff'};
export default function RootLayout({children}) {
  return <html lang="ko"><body><Header/>{children}<footer className="footer"><div className="wrap footerInner">
    <div><Brand/><p>대표: 박근호 · 싱크대 수리와 주방 부분 리폼</p><p>사업자등록번호: 492-09-03209</p><p>전화 · 문자 상담 <a href={phoneHref}>{phone}</a></p></div>
    <nav aria-label="하단 메뉴"><Link href="/cases">시공 사례</Link><Link href="/guide">사진 준비 안내</Link></nav>
  </div></footer>
    <div className="contactBar" role="group" aria-label="전화 · 문자 상담">
      <a href={phoneHref} className="contactBarCall" data-cta="bar_call">전화 상담</a>
      <a href={smsHref} className="contactBarSms" data-cta="bar_sms">문자 상담</a>
    </div>
  </body></html>;
}
