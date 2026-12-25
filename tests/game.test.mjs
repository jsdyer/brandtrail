import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pairs,rounds,match,pairGame} from '../web/rounds.mjs'

const rows=JSON.parse(readFileSync(new URL('../web/data/events.json',import.meta.url)))
const games=rounds(rows)
test('WIND changes its name before the two separate deals on April 3',()=>{
 const g=games.find(x=>x.id==='telecom')
 assert.deepEqual(g.dates,['2023-04-03','2023-04-03'])
 assert.deepEqual(g.entries.map(e=>e.trail.map(r=>r.kind)),[['Rename','Acquisition'],['Merger']])
 assert.deepEqual(g.entries.map(e=>e.deal.id),['freedom-mobile','shaw'])
 assert.deepEqual(match(g,['Videotron','Rogers']),[true,true])
 assert.deepEqual(match(g,['Rogers','Videotron']),[false,false])
})
test('every round has three choices, dated sources and no credit for a later owner',()=>{
 assert.equal(new Set(games.map(g=>g.id)).size,games.length)
 for(const g of games){
  assert.equal(new Set(g.choices).size,3)
  for(const e of g.entries){
   assert.ok(g.choices.includes(e.deal.to))
   assert.match(e.deal.url,/^https:\/\//)
   assert.equal(e.trail.find(r=>['Acquisition','Merger'].includes(r.kind)),e.deal)
  }
 }
 const search=games.find(g=>g.id==='search')
 assert.deepEqual(match(search,['Yahoo','Overture']),[false,true])
 assert.deepEqual(match(search,['Overture','Overture']),[true,true])
})
test('missing or unrelated evidence prevents a featured pair',()=>{
 assert.throws(()=>rounds(rows.filter(r=>r.id!=='freedom-mobile')))
 assert.throws(()=>rounds(rows,[{...pairs[0],cards:[['wind','instagram','phone'],pairs[0].cards[1]]}]))
})
test('custom games include newly added records and reject unsupported selections',()=>{
 const news={id:'new',from:'An example',kind:'Acquisition',to:'Company',date:'2026-12-24',url:'https://example.org/'}
 const extended=[news,...rows]
 const custom=pairGame(extended,'new,wind')
 assert.deepEqual(match(custom,['Company','Videotron']),[true,true])
 assert.deepEqual(pairGame(extended,custom.id),custom)
 for(const bad of ['','wind','elance,odesk','wind,freedom-mobile','unknown,shaw','shaw,shaw','wind,shaw,king']){
  assert.equal(pairGame(extended,bad),undefined)
 }
})
test('every distinct pair of direct deals is playable',()=>{
 const deals=rows.filter(row=>['Acquisition','Merger'].includes(row.kind))
 for(const a of deals)for(const b of deals){
  if(a===b)continue
  const game=pairGame(rows,a.id+','+b.id)
  assert.deepEqual(match(game,[a.to,b.to]),[true,true])
  assert.equal(game.choices.length,3)
 }
})
