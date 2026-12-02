import WorkshopScroll from './WorkshopScroll';
import styles from './workshop.module.css';

const art = '/workshop/';

function Hardware({ file, position }) {
  const hinge = file === 'hinge';
  return <img className={styles.hardware + ' ' + styles[position]} src={art + file + '.webp'}
    alt="" width={hinge ? 320 : 231} height={hinge ? 149 : 129} draggable="false" />;
}

export default function WorkshopScene({ service, offer }) {
  const { reveal } = offer;
  return <WorkshopScroll key={service.id}>
    <section className={styles.opening} data-service-section="hero" aria-labelledby="hero-title">
      <div className={styles.poster}>
        <div className={styles.headline}>
          <p>{service.additional ? '주방 리폼 추가 시공' : '하루인테리어'} · {service.label}</p>
          <h1 id="hero-title">{offer.headline.map(line => <span key={line}>{line}</span>)}</h1>
        </div>
        <div className={styles.fragments} aria-hidden="true">
          <Hardware file="hinge" position="hingeLeft" />
          <Hardware file="screw" position="screwRight" />
          <Hardware file="screw" position="screwLeft" />
          <Hardware file="hinge" position="hingeRight" />
        </div>
        <figure className={styles.founder}>
          <div className={styles.portraitWindow}>
            <img className={styles.portrait} src="/brand/park-geunho.webp" width="580" height="680"
              alt="작업 조끼를 입고 팔을 모은 하루인테리어 박근호 대표" fetchPriority="high" draggable="false" />
          </div>
          <figcaption className={styles.signature}>박근호 <span>대표</span></figcaption>
        </figure>
        <a className={styles.turnPage} href="#panel"><span aria-hidden="true">↓</span> {offer.scrollLabel}</a>
        <a className={styles.heroGuide} href={'/guide/' + service.id} data-cta={service.id + '_guide_hero'}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M3 7.5h4l1.6-3h6.8l1.6 3h4v12H3z"/><circle cx="12" cy="13" r="3.3"/></svg>우리 집 사진 준비
        </a>
      </div>
    </section>
    <section id="panel" data-product-reveal data-service-section="product" className={styles.panel} aria-labelledby="panel-title">
      <div className={styles.panelInner}>
        <div className={styles.panelCopy}>
          <p className={styles.subject}>{service.label}</p>
          <h2 id="panel-title">{reveal.title.map(line => <span key={line}>{line}</span>)}</h2>
          <p className={styles.panelLead}>{reveal.lines.map(line => <span key={line}>{line}</span>)}</p>
          <div className={styles.panelActions}>
            <a className={styles.button} href="#cases">실제 시공 전후 보기</a>
            <a className={styles.scopeLink} href="#estimate">{offer.action}</a>
          </div>
        </div>
        <figure className={styles.board}>
          <img src={art + reveal.image + '.webp'} alt={reveal.alt} width={reveal.width} height={reveal.height}
            loading="lazy" decoding="async" draggable="false" />
          <figcaption><span aria-hidden="true" />{reveal.caption}</figcaption>
        </figure>
      </div>
    </section>
  </WorkshopScroll>;
}
