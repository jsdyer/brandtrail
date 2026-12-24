import test from 'node:test'
import assert from 'node:assert/strict'
import * as m from '../web/model.mjs'

test('only chronologically valid paths, including a new successor',()=>{
 const d=[{from:'A',to:'B',date:'2019'},{from:'B',to:'C',date:'2018'},{from:'B',to:'D',date:'2023'}]
 assert.deepEqual(m.path(d[0],d).map(x=>x.to),['B','D'])
 assert.equal(m.path(d[0],[...d,{from:'D',to:'B',date:'2024'}]).length,2)
})
test('month precision does not invent a day',()=>assert.equal(m.when('2022-01'),'January 2022'))

test('buyer shelf uses direct purchases and the actual years in the data',()=>{
 const x={from:'A',to:'B',kind:'Acquisition',date:'1997-09'}
 const y={from:'B',to:'C',kind:'Acquisition',date:'2002-01'}
 const z={...x,kind:'Rename'}
 assert.deepEqual([...m.portfolio([x,y,z],'B')],[['1997',[x]]])
 assert.deepEqual([...m.portfolio([x,y,z],'C')],[['2002',[y]]])
})
