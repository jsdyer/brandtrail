// Editorial pairs name starting records and a dated transaction on each trail.
// Derive both destinations from the evidence. A later parent is a different step.
import {path} from './model.mjs'
export const pairs=[
 {id:'telecom',title:'Canadian telecom',hook:'Shaw and Freedom Mobile. Two deals on the same day.',
  cards:[['wind','freedom-mobile','phone'],['shaw','shaw','tower']],extra:'manitoba'},
 {id:'homepages',title:'The early web',hook:'You could build a homepage on GeoCities and visit it with Netscape. Match each to its 1999 buyer.',
  cards:[['geocities','geocities','home'],['netscape','netscape','web','Netscape']],extra:'hotmail'},
 {id:'photos',title:'Photos & messages',hook:'Before the name Meta, two familiar apps changed hands. Pick the buyer named at the time.',
  cards:[['instagram','instagram','camera'],['whatsapp','whatsapp','phone']],extra:'youtube',other:'skype'},
 {id:'search',title:'Search engines',hook:'Two search businesses sold four days apart. Can you spot their first stop before Yahoo?',
  cards:[['altavista','altavista','web'],['fast-search','fast-search','web','FAST web search']],extra:'overture',other:'youtube'},
 {id:'inbox',title:'Mail & chat',hook:'One gave you a web mailbox. The other let you know who was online. Match each to its buyer.',
  cards:[['hotmail','hotmail','mail'],['icq','icq','phone']],extra:'geocities'},
 {id:'sound',title:'Music & podcasts',hook:'One company made Winamp. Another built a podcast studio. Follow two decades of online audio.',
  cards:[['winamp','winamp','music'],['gimlet','gimlet','mic']],extra:'youtube'},
 {id:'wireless',title:'More Canadian deals',hook:'Which company bought Mobilicity? And who acquired Manitoba Telecom Services?',
  cards:[['mobilicity','mobilicity','phone'],['manitoba','manitoba','tower','MTS']],extra:'freedom-mobile'}
]

export function rounds(rows,config=pairs){
 const byId=new Map(rows.map(row=>[row.id,row]))
 return config.map(({cards,extra,other,...intro})=>{
  const entries=cards.map(([start,id,icon,label])=>{
   const trail=path(byId.get(start),rows)
   const deal=trail.find(step=>step.id===id)
   if(!deal||!['Acquisition','Merger'].includes(deal.kind))throw Error('Missing deal '+id)
   return {trail,deal,icon,label:label||deal.from}
  })
  const choices=[...new Set([...entries.map(card=>card.deal.to),byId.get(extra).to,...(other?[byId.get(other).to]:[])])].sort()
  if(entries.length!==2||choices.length!==3)throw Error('Check pair '+intro.id)
  const dates=entries.map(card=>card.deal.date).sort()
  return {...intro,entries,choices,dates}
 })
}

export function match(round,guesses){
 return round.entries.map(({deal},i)=>guesses[i]===deal.to)
}

// The first sale or merger on each path determines the question. A seeded
// choice of alternatives keeps shared challenges identical for both players.
export function pairGame(rows,id){
 if(!id?.includes(','))return
 const ids=id.split(',')
 if(ids.length!==2)return
 const starts=ids.map(key=>rows.find(row=>row.id===key))
 if(starts.some(row=>!row))return
 const isDeal=row=>['Acquisition','Merger'].includes(row.kind)
 const deals=starts.map(row=>path(row,rows).find(isDeal))
 if(deals.some(row=>!row)||deals[0]===deals[1])return
 const seen=new Set(deals.map(row=>row.to))
 const pool=rows.filter(isDeal)
 const offset=Array.from(id).reduce((sum,c)=>sum+c.charCodeAt(0),0)%pool.length
 const extras=[]
 for(const row of pool.slice(offset).concat(pool.slice(0,offset))){
  if(seen.has(row.to))continue
  seen.add(row.to)
  extras.push(row.id)
  if(seen.size===3)break
 }
 if(seen.size!==3)return
 const icons=new Map([
  ['king','gamepad'],['activision-blizzard','gamepad'],['ironsource','gamepad'],['tapjoy','gamepad'],
  ['skype','phone'],['parcast','mic'],['the-ringer','mic'],['anchor','mic'],['spinner-com','music'],
  ['youtube','tv'],['webtv-networks','tv'],['broadcast-com','tv'],['moviefone','tv']
 ])
 const cards=deals.map((deal,i)=>{
  const source=pairs.flatMap(g=>g.cards).find(card=>card[1]===deal.id)
  return [ids[i],deal.id,source?.[2]||icons.get(deal.id)||'web',source?.[3]]
 })
 const [game]=rounds(rows,[{id,title:'Custom pair',cards,extra:extras[0],other:extras[1],
  hook:'Match each name to its buyer or merger partner at the time of the deal.'}])
 return game
}
