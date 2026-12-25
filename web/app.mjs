import {mountGame} from './game.mjs'
import {comparison} from './compare.mjs'
import {$,el,link,explorer,options} from './ui.mjs'
import {when,path,portfolio} from './model.mjs'
const data=await fetch('./data/events.json').then(r=>r.json())
const trails=new Map(data.map(r=>[r.id,path(r,data)]))
const names=r=>[r.from,...trails.get(r.id).map(x=>x.to)]
const verbs={Rename:'renamed',Acquisition:'acquired by',Merger:'merged with',Combination:'combined into'}
const menu=(f,first)=>[['',first],...[...new Set(data.map(f))].sort().map(s=>[s,s])]
const decade=r=>r.date.slice(0,3)+'0s'
function render(box,r){
 const slot=el("div")
 const trail=trails.get(r.id)
 const route=$('route');route.replaceChildren(el('b',r.from))
 const dest=trail.at(-1).to
 box.append(el('div',trail.length+' documented step'+(trail.length===1?'':'s')+' / '+r.from,'eyebrow'),el('h2',r.from+' → '+dest))
 comparison(slot,r,data,(card,a)=>{
   card.append(el('strong',a.from))
   for(const b of trails.get(a.id)){
    card.append(el('span',verbs[b.kind]+' · '+b.date.slice(0,4)),el('strong',b.to))
    card.append(link('Evidence',b.url))
   }
 },a=>a.from)
 box.append(slot)
 for(const x of trail){
   const note=(x.id==='offerpal-media'?'filing · ':'')+x.date.slice(0,4)
   route.append(el('span','↓ '+verbs[x.kind]+' · '+note),el('b',x.to))
   const node=el('div',null,'event')
   node.append(el('div',when(x.date)+' · '+(x.id==='offerpal-media'?'Rename evidence':x.kind),'eyebrow'),el('h3',x.from+' → '+x.to),el('p',x.note),
     link('Read '+(x.url.includes('#page=32')?'the acquisition table, page 32':x.url.includes('sec.gov')?'the SEC filing':x.id==='manitoba'?'the tariff, page 1':'the company release'),x.url))
   box.append(node)
 }
 const handoff={
  geocities:['What happened to the homepages?', 'internetgraveyard/#service=geocities'],
  hotmail:['Compare Hotmail with Gmail in 2004', 'mailhistory/#compare=hot-before,gmail-launch'],
  icq:['When did ICQ close?', 'internetgraveyard/#service=icq'],
  skype:['Follow the move from Skype to Teams', 'internetgraveyard/#service=skype']
 }[r.id]
 if(handoff)box.append(link(handoff[0],'https://coolcode.ca/'+handoff[1]))
 const related=data.filter(a=>a!==r&&(a.date===r.date||names(a).at(-1)===dest)).sort((a,b)=>Number(b.date===r.date)-Number(a.date===r.date))
 if(related.length){
  box.append(el('h3','Same date or destination'))
  for(const a of related){
   const b=el('button',a.from+' ↗','related')
   b.onclick=()=>{location.hash='record='+encodeURIComponent(a.id);box.scrollIntoView({block:'start'})}
   box.append(b)
  }
 }
}
mountGame(data)
explorer({data,defaultId:'king',filters:menu(r=>r.kind,'All types'),extra:menu(decade,'Every decade'),
 match:(r,q,k,t)=>(!k||r.kind===k)&&(!t||decade(r)===t)&&[...names(r),...trails.get(r.id).map(t=>t.note)].join(' ').toLowerCase().includes(q),
 summary:d=>d.length+' starting records',describe:r=>[r.from,r.date.slice(0,4)+' · '+r.kind+' → '+r.to],render,
 columns:['from','to','event','date','note','source','path'],file:'brand-trail',
 values:r=>[r.from,r.to,r.kind,r.date,r.note,r.url,names(r).join(' > ')]})

document.addEventListener('selectionempty',()=>$('route').replaceChildren(el('b','No path in this selection')))

const allYears=data.map(r=>r.date.slice(0,4)).sort()
$('span').textContent=allYears[0]+'–'+allYears.at(-1)
const buyers=[...new Set(data.filter(r=>r.kind==='Acquisition').map(r=>r.to))].sort()
options($('buyer'),buyers.map(k=>[k,k]))
if(buyers.includes('AOL'))$('buyer').value='AOL'
function draw(){
 const years=portfolio(data,$('buyer').value)
 $('years').replaceChildren()
 for(const [year,events] of years){
   const line=el('div',null,'trail-year')
   line.append(el('strong',year))
   for(const r of events){
     const btn=el('button',r.from)
     btn.onclick=()=>{
       document.dispatchEvent(new CustomEvent('showrecord',{detail:r.id}))
       $('detail').focus({preventScroll:true})
       $('detail').scrollIntoView({block:'start'})
     }
     line.append(btn)
   }
   $('years').append(line)
 }
}
$('buyer').onchange=draw
draw()
