import test from 'node:test';
import assert from 'node:assert/strict';
import {onRequestGet,onRequestPost} from '../functions/api/lead.js';
test('disabled endpoint never reads body or forwards/stores a lead',async()=>{
 const original=globalThis.fetch;
 globalThis.fetch=()=>{throw Error('unexpected network')};
 try{
 const request={json(){throw Error('body must not be read')},text(){throw Error('body must not be read')}};
 const env={LEADS_KV:{put(){throw Error('storage prohibited')}}};
 const r=await onRequestPost({request,env});
 assert.equal(r.status,503);assert.equal((await r.json()).code,'intake_disabled');
 const g=onRequestGet();assert.equal((await g.json()).accepting,false);
 }finally{globalThis.fetch=original}
});
