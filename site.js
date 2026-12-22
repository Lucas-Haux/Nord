"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const glyph = name => '<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const params = new URL(location.href).searchParams;
const isIssue = params.get('issue') === '69';
const issueUrl = 'https://github.com/insanum/obsidian_nord/issues/69';
const homepage = 'https://github.com/Lucas-Haux/Nord';
const themes = [
  {key:'before',label:'Before',user:'insanum',repo:'obsidian_nord',url:'https://github.com/insanum/obsidian_nord'},
  {key:'after',label:'After',user:'Lucas-Haux',repo:'Nord',url:homepage}
];
const markers = [
  [' ', 'Open'],['/','In progress'],['x','Done'],['-','Cancelled'],['>','Deferred'],['?','Question'],['!','Important'],
  ['<','Scheduled'],['*','Starred'],['"','Quote'],['l','Location'],['b','Bookmark'],['i','Information'],['S','Savings'],
  ['I','Idea'],['p','Pros'],['c','Cons'],['f','Fire'],['k','Key'],['w','Win'],['u','Up'],['d','Down']
];
const syntax = i => '- ['+markers[i][0]+']';
const checklist = n=>markers.slice(0,n).map(([_,name],i)=>syntax(i)+' '+name).join('\n');
const catalogs = {
 tasks: {label:'Checkboxes',icon:'check',views:['preview','source','query'],copy:checklist(7),
   summary:'A clock marks work in progress. A red ban symbol marks cancelled tasks. Both work without Style Settings.',
   description:['A square with a teal center for every checked status. Only Done has a line through the label.','Seven distinct icons, including a clock for in progress and a red ban symbol for cancelled.']},
 type:{label:'Typography',icon:'type',views:['preview','source'],file:'field-notes',
   summary:'The fork uses brighter blues for emphasis and a dashed underline to distinguish missing links from existing notes.',
   description:['Field notes with a gold title, red heading, orange links and a highlighted sentence.','Field notes with a blue-green title, brighter headings, underlined links and a dashed missing link.']},
 code:{label:'Code',icon:'code',views:['preview','source'],file:'weather-station',
   summary:'The same JavaScript function uses a darker code block, a fine outline and Frost colors for keywords and function names.',
   description:['JavaScript in a gray block with pink keywords and a yellow function call.','JavaScript in an outlined block with blue keywords, cyan function names and green strings.']},
 callout:{label:'Callouts',icon:'callout',views:['preview','source'],file:'trail-guide',
   summary:'Colored edges separate tips, warnings and quotations. The fork also gives quoted text its own subtle background.',
   description:['A photo tip and trail warning followed by a quotation marked with a red rule.','A tip with a teal edge, a warning with an orange edge and a quotation on a shaded background.']},
 interface:{label:'Interface',icon:'ui',views:['workspace','menu','settings'],file:'trail-map',
   summary:'Compare the active tab, selected file and sidebar colors. Switch to the file menu or settings for a closer look.',
   description:['Original Obsidian Nord interface.','Updated interface with a darker sidebar and a Frost selection highlight.']}
};
const modes = {
 preview:['Reading view','book'],source:['Live Preview','pen'],query:['Tasks query','list'],
 workspace:['Workspace','ui'],menu:['File menu','list'],settings:['Settings','ui']
};
let tab = Object.hasOwn(catalogs,params.get('tab'))?params.get('tab'):'tasks';
let mode = catalogs[tab].views.includes(params.get('view'))?params.get('view'):catalogs[tab].views[0];
let toastTimer;
const modal=$('#enlarge');
const setHeading=()=>{
 if(isIssue && tab==='tasks'){
  document.title='Task states in Nord · Issue #69';
  $('#headline').innerHTML='Task states in <span>Nord</span>';
  $('#intro').textContent='Issue #69 · Compare completed, in-progress and cancelled tasks in the two themes.';
 } else {
  document.title='Nord for Obsidian · Before and after';
  $('#headline').innerHTML='<span>Nord</span> for Obsidian';
  $('#intro').textContent='See the same notes in Eric Davis’s original theme and Lucas Haux’s updated fork.';
 }
};
function notify(message){
 const toast=$('#toast');
 clearTimeout(toastTimer);
 toast.textContent=message;toast.classList.add('visible');
 toastTimer=setTimeout(()=>toast.classList.remove('visible'),2000);
}
async function copy(text,what){
 try{
  await navigator.clipboard.writeText(text);
  notify(what+' copied');
 }catch{
  const field=document.createElement('textarea');
  field.setAttribute('aria-label','Copy Markdown or link');
  field.value=text;
  field.readOnly=true;
  $('#dialog-title').textContent='Select and copy';
  $('#detail').replaceChildren(field);
  if(!modal.open)modal.showModal();
  field.focus();field.select();
 }
}
function showSample(themeIndex,i,view='preview'){
 const sprite=view==='source'?'live':view==='query'?'query':'mark';
 const span=document.createElement('span');
 span.className='sample';
 span.style.backgroundImage='url("media/'+themes[themeIndex].key+'-'+sprite+'.webp")';
 span.style.setProperty('--y',(100*i/21)+'%');
 span.setAttribute('role','img');
 span.setAttribute('aria-label',markers[i][1]);
 return span;
}
function examples(themeIndex,large=false){
 const list=document.createElement('div');
 list.className='examples';
 const order=isIssue?[2,1,3,0,4,5,6]:[0,1,2,3,4,5,6];
 for(const idx of order){
  const row=document.createElement('div');
  row.className='example';row.dataset.row=String(idx);
  const code=document.createElement(large?'code':'button');
  code.className='syntax';code.textContent=syntax(idx);
  if(!large){
   code.insertAdjacentHTML('afterbegin',glyph('copy'));
   code.title='Copy '+markers[idx][1]+' marker';
   code.setAttribute('aria-label',code.title+' '+syntax(idx));
   code.onclick=()=>copy(syntax(idx)+' ',syntax(idx));
   function highlight(on){$$('#panes [data-row="'+idx+'"]').forEach(el=>el.classList.toggle('active',on))}
   row.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(true)};
   row.onpointerleave=()=>highlight(false);code.onfocus=()=>highlight(true);code.onblur=()=>highlight(false);
  }
  row.append(showSample(themeIndex,idx,mode),code);list.append(row);
 }
 return list;
}
function photo(index){
 const img=new Image();
 const file=tab==='interface'?mode:tab+'-'+mode;
 img.src='media/'+themes[index].key+'-'+file+'.webp';
 img.alt=themes[index].label+', '+modes[mode][0]+'. '+catalogs[tab].description[index];
 return img;
}
function expand(index){
 const src=themes[index];
 $('#dialog-title').textContent=src.label+' · '+src.user+'/'+src.repo+' · '+modes[mode][0];
 $('#detail').replaceChildren(tab==='tasks'?examples(index,true):photo(index));
 modal.showModal();
 $('#detail').scrollTo(0,0);
}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function render(push=false){
 setHeading();
 const cat=catalogs[tab];
 for(const el of $$('.tab')){
  const on=el.dataset.tab===tab;
  el.setAttribute('aria-selected',String(on));el.tabIndex=on?0:-1;
 }
 $('#compare-body').setAttribute('aria-labelledby','tab-'+tab);
 $('#mode').replaceChildren(...cat.views.map(key=>new Option(modes[key][0],key,false,key===mode)));
 $('#mode-label').textContent=modes[mode][0];
 $('#mode-icon use').setAttribute('href','#i-'+modes[mode][1]);
 const body=$('#panes');
 body.classList.toggle('reading',tab!=='tasks');
 body.replaceChildren();
 themes.forEach((src,i)=>{
  const pane=document.createElement('article');
  pane.className='pane '+src.key;
  pane.setAttribute('aria-label',src.label+': '+cat.description[i]);
  pane.innerHTML='<div class="pane-head"><span class="badge">'+src.label+'</span>'+
   '<h3 class="pane-name"><a href="'+src.url+'" target="_blank" rel="noopener" aria-label="'+src.user+'/'+src.repo+' on GitHub"><span class="owner">'+src.user+'/</span>'+src.repo+'</a>'+(i?'<small>Preview</small>':'')+'</h3>'+
   '<button class="tool" aria-label="Enlarge '+src.label.toLowerCase()+' view" title="Enlarge">'+glyph('expand')+'</button></div>';
  pane.querySelector('.tool').onclick=()=>expand(i);
  if(tab==='tasks')pane.append(examples(i));
  else{
   const scene=document.createElement('button');
   scene.className='scene'+(tab!=='interface'?' inset':'');
   scene.title='Enlarge '+src.label.toLowerCase()+' view';
   scene.append(photo(i));scene.onclick=()=>expand(i);pane.append(scene);
  }
  body.append(pane);
 });
 const caption=$('#summary');
 caption.textContent=cat.summary;
 if(tab==='tasks'){
  caption.textContent=mode==='query'?'Tasks 8.7.0 returned these icons for the same checklist. Rows are aligned by marker for comparison.':cat.summary;
  caption.insertAdjacentHTML('beforeend',' <a href="'+issueUrl+'" target="_blank" rel="noopener">Issue #69</a>');
 }else if(mode==='menu')caption.textContent='The darker menu separates groups of commands with fine rules and keeps Delete in red.';
 else if(mode==='settings')caption.textContent='The Editor settings show the quieter panel colors, selected sidebar item and brighter Frost toggle.';
 $('#copysample').innerHTML=tab==='interface'?glyph('link')+'Copy view link':glyph('copy')+'Copy Markdown';
 if(push){
  const u=new URL(location.href);
  if(tab==='tasks')u.searchParams.delete('tab');else u.searchParams.set('tab',tab);
  if(mode===cat.views[0])u.searchParams.delete('view');else u.searchParams.set('view',mode);
  u.hash='';history.replaceState(null,'',u);
 }
}
function switchTo(key){
 tab=key;
 if(!catalogs[tab].views.includes(mode))mode=catalogs[tab].views[0];
 render(true);
}
Object.entries(catalogs).forEach(([key,cat])=>{
 const button=document.createElement('button');
 button.type='button';button.className='tab';button.dataset.tab=key;
 button.setAttribute('role','tab');button.setAttribute('aria-controls','compare-body');button.id='tab-'+key;
 button.innerHTML=glyph(cat.icon)+cat.label;
 button.onclick=()=>switchTo(key);$('#tabs').append(button);
});
$('#tabs').onkeydown=e=>{
 const btns=$$('.tab'),i=btns.indexOf(e.target);
 const next={ArrowRight:(i+1)%btns.length,ArrowLeft:(i+btns.length-1)%btns.length,Home:0,End:btns.length-1}[e.key];
 if(next!==undefined){e.preventDefault();btns[next].focus();btns[next].click()}
};
$('#mode').onchange=e=>{mode=e.target.value;render(true)};
$('#copysample').onclick=async()=>{
 const cat=catalogs[tab];
 if(tab==='interface')return copy(location.href.split('#')[0],'View link');
 if(tab==='tasks')return copy(isIssue?[2,1,3,0,4,5,6].map(i=>syntax(i)+' '+markers[i][1]).join('\n'):cat.copy,'Checklist');
 try{
  const res=await fetch('media/'+cat.file+'.md');
  if(!res.ok)throw Error();
  return copy(await res.text(),'Markdown');
 }catch{notify('Could not load the note. Try again.')}
};
markers.forEach(([key,name],i)=>{
 const button=document.createElement('button');
 button.className='marker';button.setAttribute('aria-label','Copy '+name+' marker '+syntax(i));
 const icon=document.createElement('span');icon.className='icon-bg';icon.setAttribute('aria-hidden','true');icon.append(showSample(1,i));
 const code=document.createElement('code');code.className='syntax';code.textContent=syntax(i);
 button.append(icon,document.createTextNode(name),code);
 button.onclick=()=>copy(syntax(i)+' ',syntax(i));
 $('#shelf').append(button);
});
$('#copyall').onclick=()=>copy(checklist(22),'All 22 markers');
$('#share').onclick=()=>copy(new URL('?issue=69',location.href).href,'Issue comparison link');
function markSection(){
 const nearEnd=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5;
 let current=nearEnd||$('#project').getBoundingClientRect().top<130?'project':$('#markers').getBoundingClientRect().top<130?'markers':'compare';
 $$('nav a').forEach(a=>{if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
render();
window.addEventListener('scroll',markSection,{passive:true});
markSection();
