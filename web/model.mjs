export function path(start,all){
 const route=[start], seen=new Set([start.from,start.to])
 let current=start
 while(true){
   const next=all.filter(r=>r.from===current.to&&r.date>=current.date&&!seen.has(r.to)).sort((a,b)=>a.date.localeCompare(b.date))[0]
   if(!next)break
   route.push(next);seen.add(next.to);current=next
 }
 return route
}
export const when=d=>new Date((d.length===7?d+'-01':d)+'T12:00Z').toLocaleDateString('en-US',{timeZone:'UTC',year:'numeric',month:'long',...(d.length>7?{day:'numeric'}:{})})

// A later parent is a separate step. Never count that transaction twice here.
export function portfolio(rows,buyer){
 const events=rows.filter(r=>r.kind==='Acquisition'&&r.to===buyer)
   .sort((a,b)=>a.date.localeCompare(b.date)||a.from.localeCompare(b.from))
 const years=new Map()
 for(const row of events){
   const year=row.date.slice(0,4)
   if(!years.has(year))years.set(year,[])
   years.get(year).push(row)
 }
 return years
}
