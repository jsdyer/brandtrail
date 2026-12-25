import {$,el,link,options} from './ui.mjs'
import {shareLine} from './share.mjs'
import {when} from './model.mjs'
import {rounds,match,pairGame} from './rounds.mjs'

const ns='http://www.w3.org/2000/svg'
function icon(id){
 const image=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use')
 image.setAttribute('aria-hidden','true')
 use.setAttribute('href','#'+id)
 image.append(use)
 return image
}

// Wires lie between two equally spaced rows of names and three rows of companies.
// Keep labels outside the SVG so they reflow at phone sizes and high zoom.
function wire(index,company,total){
 const y=(index+.5)*50
 const end=company<0 ? y : (company+.5)*100/total
 const line=document.createElementNS(ns,'path')
 line.setAttribute('d',company<0 ? `M0 ${y} H45` : `M0 ${y} C45 ${y} 55 ${end} 100 ${end}`)
 line.setAttribute('class','cable c'+index+(company<0?' idle':''))
 if(company>=0)line.setAttribute('pathLength','1')
 $('wires').append(line)
}

const question=e=>e.deal.kind==='Merger'?'Who merged with '+e.label+'?':'Who bought '+e.label+'?'
const action={Acquisition:'acquired by',Merger:'merged with',Rename:'renamed',Combination:'combined into'}

function evidence(entry,i,guesses){
 const {trail,deal}=entry
 const col=el('div',null,'proof-card c'+i)
 const line=deal.from+' '+action[deal.kind]+' '+deal.to
 col.append(el('h3',line))
 if(guesses[i])col.append(el('b',(guesses[i]===deal.to?'Correct':'Your pick')+' · '+guesses[i]))
 for(const step of trail){
  const row=el('div',null,'step')
  row.append(el('span',when(step.date),'eyebrow'),el('strong',step.from+' → '+step.to))
  const source=step.url.includes('#page=32')?'Filed table, p. 32':step.url.includes('sec.gov')?'SEC filing':step.id==='manitoba'?'Tariff, p. 1':'Announcement'
  const item=link(source,step.url)
  item.setAttribute('aria-label',source+' for '+step.from+' (opens in a new tab)')
  row.append(el('p',step.note),item)
  col.append(row)
 }
 return col
}

export function mountGame(data){
 const games=rounds(data)
 let game,guesses=[],solved=false
 const round=$('round')
 const menu=games.map((g,i)=>[g.id,(i+1)+' · '+g.title])
 const direct=data.filter(row=>['Acquisition','Merger'].includes(row.kind))
 function shuffle(){
  const rows=[...direct]
  const draw=()=>rows.splice(Math.floor(Math.random()*rows.length),1)[0].id
  start(draw()+','+draw())
 }
 $('search-mode').textContent='Search '+data.length+' records'

 function setView(playing){
  $('game').hidden=!playing
  $('archive').hidden=playing
  $('game-mode').setAttribute('aria-pressed',playing)
  $('search-mode').setAttribute('aria-pressed',!playing)
 }

 function stage(){
  const {entries,choices}=game
  const current=entries[guesses.length]
  const prompt=solved ? 'The recorded deals' : question(current)
  const score=solved&&guesses.length ? match(game,guesses).filter(Boolean).length+' of '+entries.length+' correct' : ''
  const progress=solved ? score||'Revealed' : 'Pick '+(guesses.length+1)+' of '+entries.length
  $('prompt').replaceChildren(el('span',progress),el('strong',prompt))
  $('hint').textContent=solved ? 'Follow the lines to see each deal. The original records are below.' :
    'Pick a company on the right. You can use it twice.'
  $('senders').replaceChildren()
  $('wires').replaceChildren()
  $('receivers').replaceChildren()
  entries.forEach((entry,i)=>{
   const picked=solved ? entry.deal.to : guesses[i]
   const active=!solved&&entry===current
   const card=el('div',null,'sender c'+i+(active?' active':''))
   const label=el('div')
   label.append(el('strong',entry.label))
   if(picked){
    const result=solved ? (entry.deal.kind==='Merger'?'Merged with ':'Bought by ') : 'Picked '
    label.append(el('small',result+picked))
   }else label.append(el('small',active?'Your turn →':'Up next'))
   card.append(icon(entry.icon),label)
   $('senders').append(card)
   wire(i,choices.indexOf(picked),choices.length)
  })
  choices.forEach(name=>{
   const node=el(solved?'div':'button',name,'receiver')
   if(solved){
    const hits=entries.filter(entry=>entry.deal.to===name)
    if(!hits.length)node.classList.add('unused')
    else node.classList.add('hit')
   }else node.onclick=()=>{
    guesses.push(name)
    if(guesses.length===entries.length)finish()
    else stage()
    $('prompt').focus({preventScroll:true})
   }
   $('receivers').append(node)
  })
  $('replay').hidden=!solved&&!guesses.length
  $('reveal').hidden=solved
  $('trail-result').hidden=!solved
  const share=$('share-game')
  share.replaceChildren()
  shareLine(share,()=>location.href)
  share.querySelector('button').textContent=solved?'Copy answer link':'Copy challenge link'
  $('proof').replaceChildren(...(solved ? entries.map((entry,i)=>evidence(entry,i,guesses)) : []))
 }

 function finish(){
  solved=true
  history.replaceState(null,'','#answer='+game.id)
  stage()
 }
 function start(id,reveal=false){
  const custom=pairGame(data,id)
  game=games.find(g=>g.id===id)||custom||games[0]
  options(round,[...menu,...(custom?[[game.id,game.title]]:[]),['shuffle','Shuffle two deals']])
  guesses=[]
  solved=reveal&&id===game.id
  round.value=game.id
  $('round-label').textContent='Choose a round · '+games.length+' stories'
  $('hook').textContent=game.hook
  const [first,last]=game.dates
  const years=[...new Set(game.dates.map(d=>d.slice(0,4)))]
  $('period').textContent=first===last ? when(first) : years.join(' & ')
  history.replaceState(null,'',solved?'#answer='+game.id:'#play='+game.id)
  stage()
 }
 function readLocation(){
  const params=new URLSearchParams(location.hash.slice(1))
  const playing=!params.has('record')
  setView(playing)
  if(playing)start(params.get('answer')||params.get('play'),params.has('answer'))
 }
 $('game-mode').onclick=()=>{
  if(!$('archive').hidden){
   setView(true)
   if(!game)start()
   else history.replaceState(null,'',solved?'#answer='+game.id:'#play='+game.id)
  }
 }
 $('search-mode').onclick=()=>{
  if(!$('game').hidden){
   setView(false)
   document.dispatchEvent(new CustomEvent('restorearchive'))
  }
  $('q').focus()
 }
 round.onchange=()=>round.value==='shuffle'?shuffle():start(round.value)
 document.addEventListener('playpair',e=>{
  setView(true)
  start(e.detail)
  $('hook').focus({preventScroll:true})
  $('game').scrollIntoView({block:'start'})
 })
 $('reveal').onclick=()=>{
  guesses=[]
  finish()
  $('prompt').focus({preventScroll:true})
 }
 $('replay').onclick=()=>{
  start(game.id)
  $('prompt').focus({preventScroll:true})
 }
 $('next-trail').onclick=()=>{
  if(games.includes(game))start(games[(games.indexOf(game)+1)%games.length].id)
  else shuffle()
  $('hook').focus({preventScroll:true})
  $('hook').scrollIntoView({block:'nearest'})
 }
 $('compare-trails').onclick=()=>{
  const [first,second]=game.entries.map(entry=>entry.trail[0].id)
  setView(false)
  document.dispatchEvent(new CustomEvent('openarchive',{detail:{first,second}}))
  $('detail').focus({preventScroll:true})
  $('compare').scrollIntoView({block:'center'})
 }
 window.addEventListener('hashchange',readLocation)
 readLocation()
}
