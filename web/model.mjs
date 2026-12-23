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
