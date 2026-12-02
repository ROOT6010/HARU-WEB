export const dynamic='force-static';
export default function robots(){return {rules:{userAgent:'*',allow:'/'},sitemap:(process.env.SITE_ORIGIN||'https://haru-kitchen.vercel.app')+'/sitemap.xml'};}
