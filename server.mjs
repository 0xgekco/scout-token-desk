import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'};
const allowed=new Set(['index.html','app.js','style.css','dossier.json','dossier.js','assets/manrope-400.ttf','assets/manrope-600.ttf','assets/manrope-800.ttf','assets/Manrope-OFL.txt','manrope-400.ttf','manrope-600.ttf','manrope-800.ttf','Manrope-OFL.txt']);
const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export function validMint(value){
 if(typeof value!=='string'||value.length<32||value.length>44)return false;
 let n=0n;for(const char of value){const i=alphabet.indexOf(char);if(i<0)return false;n=n*58n+BigInt(i);}
 let bytes=0;while(n>0n){n>>=8n;bytes++;}let zeros=0;for(const c of value){if(c!=='1')break;zeros++;}return bytes+zeros===32;
}
function send(res,status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));}
function safeLink(v){try{const u=new URL(v);return u.protocol==='https:'?u.href:null;}catch{return null;}}
function positive(v){const n=Number(v);return v!=null&&Number.isFinite(n)&&n>0?n:null;}
function nonnegative(v){const n=Number(v);return v!=null&&Number.isFinite(n)&&n>=0?n:null;}
export function normalizePairs(raw,mint){
 if(!Array.isArray(raw))return [];
 return raw.filter(p=>p?.chainId==='solana'&&p.baseToken?.address===mint).map(p=>({dex:String(p.dexId||''),pair:String(p.pairAddress||''),url:safeLink(p.url),name:String(p.baseToken?.name||''),symbol:String(p.baseToken?.symbol||''),quoteSymbol:String(p.quoteToken?.symbol||''),priceUsd:positive(p.priceUsd),liquidityUsd:nonnegative(p.liquidity?.usd),volume24h:nonnegative(p.volume?.h24),change24h:p.priceChange?.h24!=null&&Number.isFinite(Number(p.priceChange.h24))?Number(p.priceChange.h24):null,marketCap:positive(p.marketCap),websites:(Array.isArray(p.info?.websites)?p.info.websites:[]).map(w=>safeLink(w?.url)).filter(Boolean)})).sort((a,b)=>(b.liquidityUsd||0)-(a.liquidityUsd||0)).slice(0,12);
}
export const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(req.method!=='GET'){send(res,405,{error:'Only read-only GET requests are supported.'});return;}
 if(url.pathname==='/api/market'){
  const mint=url.searchParams.get('mint');if(!validMint(mint)){send(res,400,{error:'Enter a valid 32-byte Solana mint in base58.'});return;}
  try{const response=await fetch('https://api.dexscreener.com/token-pairs/v1/solana/'+mint,{signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('Provider unavailable');const raw=await response.json();send(res,200,{mint,retrievedAt:new Date().toISOString(),source:'DEX Screener public API',sourceUrl:'https://api.dexscreener.com/token-pairs/v1/solana/'+mint,pairs:normalizePairs(raw,mint)});}catch{send(res,502,{error:'Public market data is unavailable. No result has been invented. Retry when the provider recovers.'});}return;
 }
 const name=url.pathname==='/'?'index.html':url.pathname.slice(1);if(!allowed.has(name)){send(res,404,{error:'Not found'});return;}
 try{let data=await readFile(path.join(root,name));if(name==='index.html')data=data.toString().replace('<html lang="en">','<html lang="en" data-market-mode="proxy">');res.writeHead(200,{'Content-Type':types[path.extname(name)],'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});res.end(data);}catch{send(res,404,{error:'Not found'});}
});
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){server.listen(8787,'127.0.0.1',()=>process.stdout.write('Scout running at http://127.0.0.1:8787 — public data only; no wallet or API key.\n'));}
