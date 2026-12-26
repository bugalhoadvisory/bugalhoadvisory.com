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
const form=by('contact-form');
if(form){
 const topic=by('topic'),wanted=new URLSearchParams(location.search).get('topic');
 if([...topic.options].some(o=>o.value===wanted))topic.value=wanted;
 const button=by('prepare'),draftPanel=by('draft'),draftText=by('draft-text'),status=by('draft-status');
 button.disabled=false;
 const address=()=>['research','briefing','brazil-intelligence','global-intelligence'].includes(topic.value)?'research@bugalhoadvisory.com':topic.value==='founder'?'gustavo@bugalhoadvisory.com':'contact@bugalhoadvisory.com';
 const required=[form.elements.name,form.elements.message];
 const validate=()=>required.forEach(el=>el.setCustomValidity(el.value.trim()?'':tr('Please enter meaningful text.','Preencha este campo com texto válido.')));
 form.addEventListener('input',()=>{validate();draftPanel.hidden=true;draftText.value='';status.textContent=''});
 form.addEventListener('change',()=>{draftPanel.hidden=true});
 form.addEventListener('submit',e=>{
  e.preventDefault();validate();if(!form.reportValidity())return;
  const fields=new FormData(form),dest=address(),subject=tr('BAR enquiry — ','Consulta BAR — ')+topic.selectedOptions[0].textContent.trim();
  const labels=[['name',tr('Name','Nome')],['org',tr('Organisation','Organização')],['email','Email'],['country',tr('Country','País')],['message',tr('Question','Questão')]];
  const body=labels.filter(([k])=>String(fields.get(k)||'').trim()).map(([k,l])=>l+': '+String(fields.get(k)||'').trim()).join('\r\n\r\n');
  draftText.value=tr('To: ','Para: ')+dest+'\n'+tr('Subject: ','Assunto: ')+subject+'\n\n'+body;
  by('open-email').href='mailto:'+dest+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  draftPanel.hidden=false;status.textContent=tr('Draft generated locally. Nothing was sent.','Minuta preparada localmente. Nada foi enviado.');
  draftPanel.scrollIntoView({block:'nearest'});
 });
 by('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draftText.value);status.textContent=tr('Draft copied.','Minuta copiada.')}catch{draftText.focus();draftText.select();status.textContent=tr('Text selected — copy manually.','Texto selecionado — copie manualmente.')}});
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
