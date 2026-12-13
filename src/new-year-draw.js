// The SVG uses this same clockwise order, with index 0 directly under the pointer.
// Each weight is a count out of 1,000. The sectors are labels, not probability areas.
export const prizes=[
  {amount:100000,weight:1,symbol:'House'},
  {amount:5000,weight:550,symbol:'Hammer'},
  {amount:30000,weight:20,symbol:'Drill'},
  {amount:10000,weight:300,symbol:'PaintRoller'},
  {amount:50000,weight:9,symbol:'HardHat'},
  {amount:20000,weight:120,symbol:'PencilRuler'}
]
export const attempts=3
export function pick(ticket){
  for(const prize of prizes){
    if(ticket<prize.weight)return prize.amount
    ticket-=prize.weight
  }
  throw new RangeError('Ticket outside the draw')
}
export const stopAngle=amount=>(360-prizes.findIndex(p=>p.amount===amount)*360/prizes.length)%360
function issue(turn){
  const numbers=new Uint32Array(2)
  // Rejection sampling keeps all 1,000 tickets equally likely.
  do{crypto.getRandomValues(numbers)}while(numbers[0]>=4294967000)
  const code='DEMO27-'+turn+'-'+numbers[1].toString(16).padStart(8,'0').toUpperCase()
  return {turn,amount:pick(numbers[0]%1000),code}
}

export const campaign='ddomst.barn.demo.newyear.2027'
let connection
function open(){
  return connection??=new Promise((resolve,reject)=>{
    const req=indexedDB.open(campaign,1)
    req.onupgradeneeded=()=>req.result.createObjectStore('coupons',{keyPath:'turn'})
    req.onsuccess=()=>resolve(req.result)
    req.onerror=()=>reject(req.error)
  })
}

// Read and append in one transaction so two tabs cannot spend the same turn.
// Commit before animating. Reloading mid-spin should restore the actual result.
export async function coupons(spend=false){
  const db=await open()
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('coupons',spend?'readwrite':'readonly')
    const store=tx.objectStore('coupons')
    const req=store.getAll()
    let records,issued
    req.onsuccess=()=>{
      records=req.result
      if(spend&&records.length<attempts){
        issued=issue(records.length+1)
        store.add(issued)
        records.push(issued)
      }
    }
    tx.oncomplete=()=>resolve({records,issued})
    tx.onabort=()=>reject(tx.error)
  })
}
