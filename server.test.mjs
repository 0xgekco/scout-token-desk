import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validMint,normalizePairs,server} from './server.mjs';
const mint='JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN';
test('validate decoded Solana public keys and reject ticker/invalid lengths',()=>{
 assert.equal(validMint(mint),true);
 assert.equal(validMint('1'.repeat(32)),true);
 for(const v of ['JUP','0'.repeat(44),'1'.repeat(31),'1'.repeat(33),null,'z'.repeat(44)])assert.equal(validMint(v),false);
});
test('pool normalization keeps exact mint and chain, unknown values, safe links and liquidity order',()=>{
 const p=(extra={})=>({chainId:'solana',baseToken:{address:mint,name:'Jupiter',symbol:'JUP'},...extra});
 const result=normalizePairs([null,p({priceUsd:'Infinity',url:'javascript:alert(1)',liquidity:{usd:7}}),p({priceUsd:'0.2',liquidity:{usd:20},info:{websites:[{url:'https://jup.ag'},{url:'http://bad.invalid'}]}}),p({chainId:'ethereum'}),p({baseToken:{address:'different'}}),p()],mint);
 assert.equal(result.length,3);assert.equal(result[0].liquidityUsd,20);assert.equal(result[0].priceUsd,.2);assert.deepEqual(result[0].websites,['https://jup.ag/']);assert.equal(result[1].priceUsd,null);assert.equal(result[1].url,null);assert.equal(result[2].volume24h,null);assert.equal(result[2].change24h,null);
});
test('HTTP server rejects writes, invalid mints and private evidence paths; serves bundled font',async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port;
 try{
 for(const [route,status,method] of [['/',200,'GET'],['/api/market?mint=JUP',400,'GET'],['/dossier.js',200,'GET'],['/assets/manrope-400.ttf',200,'GET'],['/scout-ace-usage-20261224-2008.csv',404,'GET'],['/',405,'POST']]){const r=await fetch(base+route,{method});assert.equal(r.status,status,route);await r.arrayBuffer();}
 }finally{await new Promise(r=>server.close(r));}
});
test('dossier preserves actual billing totals and does not invent exact grouped receipt mappings',async()=>{
 const d=JSON.parse(await readFile(new URL('./dossier.json',import.meta.url)));
 assert.equal(d.receipts.length,12);assert.equal(d.billing.length,26);assert.equal(d.billing.filter(x=>x.api==='Google SERP API').length,12);assert.ok(d.billing.every(x=>x.status===200));
 assert.ok(Math.abs(d.billing.reduce((n,x)=>n+x.credits,0)-d.billingSummary.totalCredits)<1e-12);
 assert.equal(d.onchainSnapshot.info.mintAuthority,null);assert.equal(d.onchainSnapshot.info.freezeAuthority,null);assert.equal(d.onchainSnapshot.slot,485531975);assert.equal(d.verdict,'NEEDS MORE EVIDENCE');assert.match(d.receipts[1].queryGroup,/group/);
});
