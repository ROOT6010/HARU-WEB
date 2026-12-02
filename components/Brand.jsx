import Link from 'next/link';

export default function Brand() {
  return <Link className="brand" href="/" aria-label="하루인테리어 홈">
    <img src="/brand/logo-mark.svg" width="34" height="34" alt="" />
    <span>하루<span className="brandSoft">인테리어</span></span>
  </Link>;
}
