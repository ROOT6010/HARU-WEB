import {cases,services,servicePath} from '../lib/portfolio.mjs';
export const dynamic='force-static';
export default function sitemap(){
  const origin=process.env.SITE_ORIGIN || 'https://haru-kitchen.vercel.app';
  const paths=['/','/cases','/guide',...cases.map(c=>'/cases/'+c.id),...services.flatMap(s=>[servicePath(s),'/cases/category/'+s.id,'/guide/'+s.id])];
  return paths.map(path=>({url:origin+path}));
}
