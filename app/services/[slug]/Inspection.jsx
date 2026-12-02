import { RiseLines, InView } from '../../../components/premium/Motion';
import { GlitchDiagram, VennShapes, Mascot, TitleCard } from '../../../components/premium/Blocks';
import s from '../../../components/premium/premium.module.css';

export default function Inspection({ inspection }) {
  const [a, b, c] = inspection.points;
  return <section id="inspection" data-service-section="method" className={s.section} aria-labelledby="inspection-title">
    <div className={s.wrap + ' ' + s.split}>
      <div className={s.stickyCol}>
        <TitleCard as="p" kicker="시공 전 확인할 곳" title="How We Check" />
        <Mascot src="/premium/mascot-diagnose.png" width={640} height={482} className={s.mascotDiagnose}
          alt="손전등을 들고 싱크대 하부장 안을 살펴보는 박근호 대표 캐릭터" bubble="살릴 수 있는 곳부터 같이 볼게요" />
      </div>
      <div className={s.glass}>
        <RiseLines id="inspection-title" className={s.title} lines={[inspection.title]} />
        <InView><p className={s.body + ' ' + s.fade}>{inspection.text}</p></InView>
        <div className={s.vennWrap}>
          <GlitchDiagram label={inspection.points.join(', ') + '을 함께 보고 ' + inspection.core + ' 범위를 정해요'}
            shapes={<VennShapes top={['CHECK 01', a]} left={['CHECK 02', b]} right={['CHECK 03', c]} core={inspection.core} />} />
        </div>
      </div>
    </div>
  </section>;
}
