'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Brand from './Brand';
import { serviceBySlug } from '../lib/portfolio.mjs';
import { phoneHref, smsHref } from '../lib/brand.mjs';

const sections = [['/#services','시공 분야'],['/cases','시공 사례'],['/#about','하루 소개']];
export default function Header() {
  const pathname = usePathname();
  const currentService = pathname.startsWith('/services/') ? serviceBySlug[pathname.split('/')[2]] : undefined;
  const [open,setOpen] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event) { if (!header.current?.contains(event.target)) setOpen(false); }
    function escape(event) { if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); } }
    document.addEventListener('pointerdown',closeOutside);
    document.addEventListener('focusin',closeOutside);
    document.addEventListener('keydown',escape);
    return () => {
      document.removeEventListener('pointerdown',closeOutside);
      document.removeEventListener('focusin',closeOutside);
      document.removeEventListener('keydown',escape);
    };
  },[open]);
  const links = sections.map(([href,label]) => <Link key={href} href={href} aria-current={href === '/cases' && pathname.startsWith('/cases') ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>);
  return <header ref={header} className="header" data-workshop>
    <a href="#main" className="skip">본문으로 건너뛰기</a>
    <div className="wrap bar">
      <Brand /><nav aria-label="주 메뉴" className="desktopNav">{links}</nav>
      <div className="headerActions">{currentService
        ? <a className="serviceHeaderLink" href="#cases" onClick={() => setOpen(false)}>시공 전후 보기</a>
        : <a className="primary headerCta" href={phoneHref} data-cta="header_call" onClick={() => setOpen(false)}>전화 상담</a>}
        <button ref={menuButton} type="button" className="menuButton" aria-label={open?'메뉴 닫기':'메뉴 열기'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span aria-hidden="true"/><span aria-hidden="true"/><span aria-hidden="true"/></button>
      </div>
    </div>
    <nav aria-label="모바일 메뉴" id="mobile-menu" className="mobileNav" hidden={!open}>{links}<a href={phoneHref} data-cta="menu_call">전화 상담</a><a href={smsHref} data-cta="menu_sms">문자 상담</a></nav>
  </header>;
}
