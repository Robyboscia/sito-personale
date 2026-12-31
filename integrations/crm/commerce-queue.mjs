// Durable offline queue. No network or real email sender. Each job is a technical
// reference; current consent and order state must be supplied by an authoritative resolver.
import {DatabaseSync} from 'node:sqlite';
import {commerceEligibility} from './commerce-eligibility.mjs';
const kinds=new Set(['order.received','payment.paid','order.shipped','digital.delivery','cart.abandoned','customer.reorder','customer.reactivate','customer.feedback','customer.cross_sell']);
const valid=v=>typeof v==='string' && /^[a-zA-Z0-9:_-]{1,160}$/.test(v);
export function openCommerceQueue(path){
 const db=new DatabaseSync(path);
 db.exec(`PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS commerce_jobs(
 id TEXT PRIMARY KEY, kind TEXT NOT NULL, entity_id TEXT NOT NULL, due_at INTEGER NOT NULL,
 state TEXT NOT NULL DEFAULT 'pending', reason TEXT
 );`);
 const insert=db.prepare('INSERT OR IGNORE INTO commerce_jobs(id,kind,entity_id,due_at) VALUES (?,?,?,?)');
 const get=db.prepare('SELECT * FROM commerce_jobs WHERE id=?');
 const due=db.prepare("SELECT * FROM commerce_jobs WHERE state='pending' AND due_at<=? ORDER BY due_at,id LIMIT ?");
 const save=db.prepare('UPDATE commerce_jobs SET state=?,reason=? WHERE id=?');
 const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const result=fn();db.exec('COMMIT');return result;}catch(e){db.exec('ROLLBACK');throw e;}};
 return {
  enqueue({id,kind,entityId,dueAt}){
   if(!valid(id)||!valid(entityId)||!kinds.has(kind)||!Number.isSafeInteger(dueAt)||dueAt<0)throw new Error('Invalid job');
   return tx(()=>{insert.run(id,kind,entityId,dueAt);const row=get.get(id);
    if(row.kind!==kind||row.entity_id!==entityId||row.due_at!==dueAt)throw new Error('Conflicting job');
    return {...row};});
  },
  // Simulation only: records an eligibility decision, NEVER records a live send.
  // Resolver is synchronous so current-state checks and recording share one transaction.
  simulateDue(now,resolve,limit=100){
   if(!Number.isSafeInteger(now)||!Number.isSafeInteger(limit)||limit<1||limit>100)throw new Error('Invalid window');
   return tx(()=>due.all(now,limit).map(job=>{
    const current=resolve({...job});
    if(!current||typeof current.then==='function')throw new Error('Synchronous current state required');
    const result=commerceEligibility({...current,kind:job.kind,now,dueAt:job.due_at,alreadySent:false});
    const state=result.eligible?'simulated_eligible':'simulated_excluded';
    save.run(state,result.reason??null,job.id);
    return {id:job.id,state,...result};
   }));
  },
  status(id){const row=get.get(id);return row?{...row}:null;},
  close(){db.close();}
 };
}
