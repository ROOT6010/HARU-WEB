import {notFound} from 'next/navigation';
import PhotoGuide from '../../../components/PhotoGuide';
import {services,serviceById} from '../../../lib/portfolio.mjs';
export const dynamicParams=false;
export function generateStaticParams(){return services.map(s=>({type:s.id}));}
export async function generateMetadata({params}){const {type}=await params;return {title:(serviceById[type]?.label||'주방 리폼')+' 사진 준비 안내',alternates:{canonical:'/guide/'+type}};}
export default async function Guide({params}){const {type}=await params;if(!serviceById[type])notFound();return <PhotoGuide type={type}/>;}
