import crypto from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { seed, library } from '../lib/seed.mjs';

const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const fail=(error,status=400)=>json({error},status);
const digest=x=>crypto.createHash('sha256').update(x).digest();
const equal=(a,b)=>crypto.timingSafeEqual(digest(a),digest(b));
const configured=()=>typeof process.env.ADMIN_PASSWORD==='string' && process.env.ADMIN_PASSWORD.length>=12 && typeof process.env.ADMIN_SESSION_SECRET==='string' && process.env.ADMIN_SESSION_SECRET.length>=32;
const signature=p=>crypto.createHmac('sha256',process.env.ADMIN_SESSION_SECRET).update(p).digest('base64url');
const authVersion=()=>crypto.createHmac('sha256',process.env.ADMIN_SESSION_SECRET).update(process.env.ADMIN_PASSWORD).digest('hex');
function sign(){const p=Buffer.from(JSON.stringify({role:'admin',exp:Math.floor(Date.now()/1000)+28800,v:authVersion()})).toString('base64url');return p+'.'+signature(p);}
function verified(req){if(!configured())return false;try{const [p,s,...extra]=(req.headers.get('authorization')||'').replace(/^Bearer /,'').split('.');if(extra.length||!p||!s||!equal(s,signature(p)))return false;const t=JSON.parse(Buffer.from(p,'base64url'));return t.role==='admin'&&t.v===authVersion()&&t.exp>Math.floor(Date.now()/1000);}catch{return false;}}
function itemInput(b){
 const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const nameAr=str(b.nameAr,120),nameEn=str(b.nameEn,120)||nameAr,categoryId=str(b.categoryId,80);
 const price=Number(b.price),image=str(b.image,500);
 if(!nameAr||!seed.categories.some(x=>x.id===categoryId)||b.price===''||b.price==null||!Number.isFinite(price)||price<0||price>50000)throw Error('بيانات الصنف غير صالحة.');
 if(image&&(!/^(?:https?:\/\/|\/(?:media|uploads|src\/assets|assets)\/)/i.test(image)||/[<>"\\\r\n]/.test(image)||image.includes('..')))throw Error('رابط الصورة غير صالح.');
 return {nameAr,nameEn,categoryId,price:Math.round(price*100)/100,...(image?{image}:{}),descriptionAr:str(b.descriptionAr,300),descriptionEn:str(b.descriptionEn,300),...(b.isTobacco?{isTobacco:true}:{})};
}
const store=()=>getStore({name:'gazebo-menu-v1',consistency:'strong'});
async function allMenu(db){
 const {blobs}=await db.list({prefix:'items/'});
 const records=await Promise.all(blobs.map(async b=>[b.key.slice(6),await db.get(b.key,{type:'json'})]));
 const updates=new Map(records),items=[];
 for(const item of seed.items){const updated=updates.get(item.id);if(!updated?.deleted)items.push(updated?.item||item);updates.delete(item.id);}
 for(const r of updates.values())if(r?.item&&!r.deleted)items.push(r.item);
 return {...seed,items};
}
function mime(b){if(b.length<12)return null;if(b[0]===255&&b[1]===216&&b[2]===255)return ['jpg','image/jpeg'];if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return ['png','image/png'];if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return ['webp','image/webp'];return null;}
export default async function handler(req,context){
 const url=new URL(req.url);
 const path=url.pathname.replace(/^\/(?:\.netlify\/functions\/api|api)(?=\/|$)/,'');
 const method=req.method;
 try{
  if(path==='/admin/status'&&method==='GET')return json({needsSetup:false,envManaged:true});
  if(path==='/admin/setup'||path==='/admin/change-password')return fail('تتم إدارة كلمة المرور عبر إعدادات Netlify.',403);
  if(path==='/admin/login'&&method==='POST'){
   if(!configured())return fail('يجب إعداد ADMIN_PASSWORD و ADMIN_SESSION_SECRET في Netlify أولاً.',503);
   const db=store(), key='rate/'+crypto.createHash('sha256').update(context.ip||'unknown').digest('hex');
   const now=Date.now(),previous=await db.get(key,{type:'json'}),rate=previous?.until>now?previous:{count:0,until:now+600000};
   if(rate.count>=12)return fail('محاولات كثيرة؛ حاول لاحقاً.',429);
   const b=await req.json();
   if(typeof b.password!=='string'||!equal(b.password,process.env.ADMIN_PASSWORD)){await db.setJSON(key,{...rate,count:rate.count+1});return fail('كلمة السر غير صحيحة.',401);}
   await db.delete(key);return json({token:sign(),envManaged:true});
  }
  if(path.startsWith('/admin/')&&!verified(req))return fail('Authentication required.',401);
  if(path==='/admin/session'&&method==='GET')return json({authenticated:true,envManaged:true});
  const db=store();
  if(path==='/menu'&&method==='GET')return json(await allMenu(db));
  const upload=path.match(/^\/uploads\/(dish-[\w-]+\.(?:jpg|png|webp))$/);
  if(upload&&method==='GET'){
   const result=await db.getWithMetadata('uploads/'+upload[1],{type:'arrayBuffer'});
   if(!result)return fail('Not found',404);
   return new Response(result.data,{headers:{'Content-Type':result.metadata?.type||'application/octet-stream','Cache-Control':'public,max-age=604800','X-Content-Type-Options':'nosniff'}});
  }
  if(path==='/admin/media-library'&&method==='GET'){
   const {blobs}=await db.list({prefix:'uploads/'});
   return json({images:[...library,...blobs.map(x=>({url:'/'+x.key,label:x.key.slice(8),group:'uploads'}))]});
  }
  if(path==='/admin/upload'&&method==='POST'){
   const b=await req.json();if(typeof b.dataBase64!=='string'||b.dataBase64.length>4000000)return fail('حجم الصورة كبير جداً.');
   const bytes=Buffer.from(b.dataBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/,''),'base64'),kind=mime(bytes);
   if(bytes.length>2.5*1024*1024||!kind)return fail('الصورة يجب أن تكون JPG أو PNG أو WebP وبحجم لا يتجاوز 2.5 MB.');
   const name='dish-'+Date.now()+'-'+crypto.randomBytes(8).toString('hex')+'.'+kind[0];
   await db.set('uploads/'+name,bytes,{metadata:{type:kind[1]}});return json({url:'/uploads/'+name},201);
  }
  if(path==='/admin/menu/items'&&method==='POST'){
   let item;try{item=itemInput(await req.json());}catch(e){return fail(e.message);}
   item={id:'item-'+crypto.randomUUID(),...item};await db.setJSON('items/'+item.id,{item});return json({item,menu:await allMenu(db)},201);
  }
  const edit=path.match(/^\/admin\/menu\/items\/([A-Za-z0-9_-]{1,80})$/);
  if(edit&&(method==='PUT'||method==='DELETE')){
   const id=edit[1],menu=await allMenu(db),old=menu.items.find(x=>x.id===id);if(!old)return fail('الصنف غير موجود.',404);
   if(method==='DELETE'){await db.setJSON('items/'+id,{deleted:true});return json({deletedId:id,menu:await allMenu(db)});}
   let item;try{item={id,...itemInput({...old,...await req.json()})};}catch(e){return fail(e.message);}
   await db.setJSON('items/'+id,{item});return json({item,menu:await allMenu(db)});
  }
  return fail('Not found',404);
 }catch(e){console.error('Gazebo API error:',e?.message);return fail('تعذر إتمام الطلب.',500);}
}
