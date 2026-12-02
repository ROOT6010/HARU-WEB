import { notFound } from 'next/navigation';
import CaseList from '../../../../components/CaseList';
import { services, serviceById } from '../../../../lib/portfolio.mjs';
export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({type:s.id})); }
export async function generateMetadata({params}) {
  const {type} = await params;
  return { title:(serviceById[type]?.label || '주방 리폼')+' 시공 사례', alternates:{canonical:'/cases/category/'+type} };
}
export default async function Page({params}) {
  const {type} = await params;
  if (!serviceById[type]) notFound();
  return <CaseList type={type}/>;
}
