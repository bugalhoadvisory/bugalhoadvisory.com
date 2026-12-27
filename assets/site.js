'use strict';
const pt=document.documentElement.lang.startsWith('pt');
const tr=(a,b)=>pt?b:a;
const by=id=>document.getElementById(id);
const menu=by('menu'),nav=by('main-nav');
if(menu&&nav){
 const toggle=open=>{menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)};
 menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
}
const filters=by('filters');
if(filters){
 const controls=['theme','language','format','year','region','series'].map(k=>by('filter-'+k));
 const apply=()=>{let count=0,works=0;const [theme,lang,format,year,region,series]=controls.map(x=>x.value);
  for(const rec of document.querySelectorAll('.library-record')){
   const matches=(theme==='all'||rec.dataset.themes.split(' ').includes(theme))&&(year==='all'||rec.dataset.year===year)&&(region==='all'||rec.dataset.region===region)&&(series==='all'||rec.dataset.series===series);
   let local=0;for(const li of rec.querySelectorAll('[data-format]')){li.hidden=!(matches&&(lang==='all'||li.dataset.language===lang)&&(format==='all'||li.dataset.format===format));if(!li.hidden)local++}
   rec.hidden=local===0;count+=local;if(local)works++;
  }
  by('filter-status').textContent=pt?works+' '+(works===1?'obra':'obras')+' · '+count+' '+(count===1?'versão catalogada':'versões catalogadas'):works+' '+(works===1?'work':'works')+' · '+count+ ' catalogued '+(count===1?'edition':'editions');
 };
 controls.forEach(x=>x.addEventListener('change',apply));by('clear-library')?.addEventListener('click',()=>{controls.forEach(x=>x.value='all');apply()});apply();
}
const share=by('copy-link');
if(share)share.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);by('share-status').textContent=tr('Link copied.','Link copiado.')}catch{by('share-status').textContent=tr('Copy the address from your browser.','Copie o endereço do navegador.')}});
const it=by('insight-theme'),iy=by('insight-year');
if(it&&iy){
 const wanted=new URLSearchParams(location.search).get('theme');if([...it.options].some(o=>o.value===wanted))it.value=wanted;
 const show=()=>{let n=0;for(const rec of document.querySelectorAll('.editorial-record')){rec.hidden=!((it.value==='all'||rec.dataset.theme===it.value)&&(iy.value==='all'||rec.dataset.year===iy.value)&&(!rec.dataset.featured||it.value===rec.dataset.theme));if(!rec.hidden)n++}
 by('insight-status').textContent=pt?n+' '+(n===1?'perspectiva em revisão':'perspectivas em revisão'):n+' '+(n===1?'perspective':'perspectives')+' under review'};
 it.addEventListener('change',show);iy.addEventListener('change',show);show();
}
