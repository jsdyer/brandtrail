import {pairGame} from './rounds.mjs'
import {el,options} from './ui.mjs'
export function comparison(slot,primary,records,display,title){
 slot.id='compare'
 const label=el('label','Compare with a second record')
 const select=el('select')
 const results=el('div',null,'pair')
 results.setAttribute('aria-live','polite')
 const play=el('button','Make a challenge with these two names →')
 play.className='play-pair'
 label.append(select)
 slot.append(label,results,play)
 const rows=records.filter(r=>r!==primary)
 options(select,[['','Choose another record…'],...rows.map(r=>[r.id,title(r)])])
 const params=new URLSearchParams(location.hash.slice(1))
 select.value=rows.find(r=>r.id===params.get('vs'))?.id||''
 select.onchange=()=>{
   const other=rows.find(r=>r.id===select.value)
   results.replaceChildren()
   const challenge=other&&pairGame(records,primary.id+','+other.id)
   play.hidden=!challenge
   play.onclick=challenge?()=>document.dispatchEvent(new CustomEvent('playpair',{detail:challenge.id})):null
   if(other){
     params.set('vs',other.id)
     for(const row of [primary,other]){
       const card=el('div')
       display(card,row)
       results.append(card)
     }
   }else params.delete('vs')
   history.replaceState(null,'','#'+params)
 }
 select.onchange()
}
