import Link from 'next/link';
import { photo, serviceById, servicePath } from '../lib/portfolio.mjs';
import { landings } from '../lib/service-landings.mjs';

export function CaseCard({item}) {
  return <article className="caseCard"><Link href={'/cases/'+item.id}>
    <div className="cover"><img width="640" height="420" src={photo(item.id,'after','small')} alt="" loading="lazy"/></div>
    <div className="cardBody"><p>{serviceById[item.service].label}</p><h3>{item.title}</h3></div>
  </Link></article>;
}
export function ServiceCards({services}) {
  return <div className="fieldGrid">{services.map(service => {
    const { image, width, height } = landings[service.id].reveal;
    return <Link className="fieldCard" data-haru-service={service.id} key={service.id} href={servicePath(service)}>
      <div className="fieldPhoto"><img width={width} height={height} src={'/workshop/' + image + '.webp'} alt="" loading="lazy" /></div>
      <div className="fieldCopy"><h3>{service.label}</h3><p>{service.additional ? '주방 리폼과 함께하는 추가 시공' : service.detail}</p></div>
    </Link>;
  })}</div>;
}
export function ConsultBand({href='/guide'}) {
  return <div className="consultBand"><div><h2>우리 주방은 어떻게 찍을까요?</h2><p>전체 모습과 불편한 곳, 사진 두 장을 준비하는 방법이에요.</p></div><Link href={href} className="primary">사진 준비 안내</Link></div>;
}
