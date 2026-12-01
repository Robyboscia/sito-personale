import test from 'node:test';
import assert from 'node:assert/strict';
import {cartSummary,readSavedCart} from '../integrations/shop/cart.mjs';
test('restoring local cart revalidates quantities and discards stored prices',()=>{
 assert.deepEqual(readSavedCart('[{"id":"mp-1","quantity":2,"cents":1}]'),[{id:'mp-1',quantity:2}]);
 for(const raw of ['{','[{"id":"missing","quantity":1}]','[{"id":"mp-1","quantity":11}]']) {
  assert.deepEqual(readSavedCart(raw),[]);
 }
});
test('empty cart',()=>assert.deepEqual(cartSummary([]),{lines:[],subtotal:0,units:0,currency:'EUR',checkoutEnabled:false}));
test('bundle pricing and total units',()=>{const r=cartSummary([{id:'mp-3',quantity:2},{id:'mp-1',quantity:1}]);assert.equal(r.subtotal,28100);assert.equal(r.units,7);assert.equal(r.checkoutEnabled,false)});
test('ignores client-supplied price',()=>assert.equal(cartSummary([{id:'mp-6',quantity:1,cents:1}]).subtotal,22200));
test('merges duplicate items',()=>assert.equal(cartSummary([{id:'mp-1',quantity:1},{id:'mp-1',quantity:2}]).lines[0].quantity,3));
test('rejects invalid quantities and unknown products',()=>{for(const item of [{id:'unknown',quantity:1},{id:'mp-1',quantity:0},{id:'mp-1',quantity:1.5},{id:'mp-1',quantity:11},{id:'mp-1',quantity:'1'}])assert.throws(()=>cartSummary([item]));assert.throws(()=>cartSummary([{id:'mp-1',quantity:6},{id:'mp-1',quantity:5}]))});
