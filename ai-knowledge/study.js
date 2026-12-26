const $=id=>document.getElementById(id),key='ai.study.v1',today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Hong_Kong'});
let data={done:{},saved:{},dark:matchMedia('(prefers-color-scheme:dark)').matches},notes=[],mode='Lessons';
try{data=JSON.parse(localStorage.getItem(key))||data}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{alert('Storage unavailable. Changes are temporary.')}}
function paint(){document.body.classList.toggle('dark',data.dark)}
paint();$('theme').onclick=()=>{data.dark=!data.dark;paint();save()};
function el(parent,tag,label){let e=document.createElement(tag);e.textContent=label;parent.append(e);return e}
function toggle(parent,k,id,a,b){let btn=el(parent,'button',data[k][id]?b:a);btn.setAttribute('aria-pressed',!!data[k][id]);btn.onclick=()=>{if(data[k][id])delete data[k][id];else data[k][id]=today();save();render()}}
function due(id){let d=data.done[id];if(!d)return false;let age=Math.floor((Date.parse(today())-Date.parse(d))/86400000);return [2,6,13,29,59].some(n=>age>=n&&(!data.review?.[id]||Date.parse(data.review[id])<Date.parse(d)+86400000*n))}
function render(){
if($('actions')){let a=$('actions'),id=a.dataset.day;a.replaceChildren();toggle(a,'done',id,'Mark complete','Completed ✓');toggle(a,'saved',id,'Bookmark','Bookmarked ✓');if(due(id)){data.review??={};toggleReview(a,id)}return}
let l=$('list');l.replaceChildren();$('progress').textContent=notes.filter(n=>data.done[n.day]).length+' of '+notes.length+' completed · '+notes.filter(n=>due(n.day)).length+' due for review';
for(let b of $('tabs').children)b.setAttribute('aria-pressed',b.textContent===mode);
for(let n of notes){
if($('topic').value&&n.topic!==$('topic').value||!JSON.stringify(n).toLowerCase().includes($('search').value.trim().toLowerCase()))continue;
if(mode==='Bookmarks'&&!data.saved[n.day]||mode==='Review'&&!due(n.day))continue;
let extra=({Glossary:n.terms,Trends:n.trend,Profiles:n.profile,Tools:n.tool})[mode];
if(!['Lessons','Bookmarks','Review'].includes(mode)&&!extra)continue;
let s=el(l,'section','');el(s,'small',[n.day,n.topic,n.level,data.done[n.day]?'Completed ✓':''].filter(Boolean).join(' · '));el(el(s,'h3',''),'a',n.title).href=n.url;
if(extra)el(s,'p',extra);if(mode==='Review')el(s,'p','Explain the idea from memory, then open the lesson to check.');toggle(s,'saved',n.day,'Bookmark','Bookmarked ✓')}
if(!l.children.length)el(l,'p',mode==='Review'?'Nothing due in this selection. Reviews follow completion after 2, 6, 13, 29 and 59 days.':'No matching entries yet.')}
function toggleReview(a,id){el(a,'button','Finish review').onclick=()=>{data.review[id]=today();save();render()}}
if($('actions'))render();else{
$('search').oninput=$('topic').onchange=render;for(let b of $('tabs').children)b.onclick=()=>{mode=b.textContent;render()};
$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='ai-study.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('restore').onclick=()=>$('file').click();$('file').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(typeof x.dark!=='boolean'||![x.done,x.saved,x.review||{}].every(o=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(([k,v])=>[k,v].every(t=>/^\d{4}-\d\d-\d\d$/.test(t)))))throw Error();if(confirm('Replace local progress with this backup?')){data=x;save();paint();render()}}catch{alert('Invalid study backup')}e.target.value=''};
fetch('catalog.json',{cache:'no-cache'}).then(r=>r.json()).then(rows=>{notes=rows;let n=notes[0],s=$('latest');if(!n)throw Error();s.replaceChildren();el(s,'small','LATEST   /   '+n.day);el(s,'h2',n.title);el(s,'a','Read lesson →').href=n.url;for(let t of new Set(notes.map(n=>n.topic)))el($('topic'),'option',t);render()}).catch(()=>$('list').textContent='Archive unavailable. Refresh after publication.')}