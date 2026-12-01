import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {news,vehicles} from './src/data/site';
const originalOrigin='https://formula-sae-uni-lima.warmlatte64.chatgpt.site/';
export default defineConfig(({mode})=>{
 const pages=mode==='github-pages';
 return {
  base:pages?'/ums/':'/',
  plugins:[react(),tailwindcss(),{
   name:'github-pages-entrypoints',
   enforce:'post',
   transformIndexHtml(html){return pages?html.replaceAll(originalOrigin,'https://mazk36.github.io/ums/'):html},
   generateBundle:{order:'post',handler(_options,bundle){
    if(!pages)return;
    const html=bundle['index.html'];
    if(!html||html.type!=='asset')throw new Error('Missing built index.html');
    const paths=['nosotros','equipo','departamentos','monoplazas','competicion','investigacion','noticias','patrocinadores','contacto','informacion',...vehicles.map(v=>`monoplazas/${v.slug}`),...news.map(n=>`noticias/${n.slug}`)];
    for(const path of paths)this.emitFile({type:'asset',fileName:`${path}/index.html`,source:html.source});
    this.emitFile({type:'asset',fileName:'404.html',source:html.source});
    this.emitFile({type:'asset',fileName:'.nojekyll',source:''});
   }},
  }],
 };
});
