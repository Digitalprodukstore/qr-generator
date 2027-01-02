const crypto = require('node:crypto');
const { sendJson, hasValidSession, constantTimeEqual } = require('../_adminAuth');
const { fetchRedisJson } = require('../_redisFetch');
const { isSameOriginRequest } = require('../_sameOrigin');
const KEY = 'qr-admin:credentials:v1';
const VERSION_KEY = 'qr-admin:auth-version:v1';
async function command(commands) {
  const url=process.env.UPSTASH_REDIS_REST_URL, token=process.env.UPSTASH_REDIS_REST_TOKEN;
  if(!url||!token)throw new Error('STORE_UNAVAILABLE');
  const endpoint=commands.length===1?url.replace(/\/+$/,''):url.replace(/\/+$/,'')+'/pipeline';
  const body=commands.length===1?commands[0]:commands;
  const {response,payload}=await fetchRedisJson(endpoint,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!response.ok||!payload||payload.error)throw new Error('STORE_UNAVAILABLE');
  if(commands.length>1&&(!Array.isArray(payload)||payload.length!==commands.length||payload.some(item=>!item||item.error)))throw new Error('STORE_UNAVAILABLE');
  return commands.length===1?payload.result:payload;
}
function hash(value){const salt=crypto.randomBytes(16).toString('hex');return {salt,hash:crypto.scryptSync(value,salt,64).toString('hex')};}
function verify(value,record){if(!record||!record.salt||!record.hash)return false;const a=crypto.scryptSync(value,record.salt,64),b=Buffer.from(record.hash,'hex');return a.length===b.length&&crypto.timingSafeEqual(a,b);}
function validEmail(v){return typeof v==='string'&&v.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
module.exports=async function(req,res){
 res.setHeader('Cache-Control','no-store, max-age=0');
 if(req.method==='GET'){
  if(!(await hasValidSession(req)))return sendJson(res,401,{error:'Sesi Admin tidak valid.'});
  try{const raw=await command([['GET',KEY]]);const data=raw?JSON.parse(raw):null;return sendJson(res,200,{email:data?.email||process.env.ADMIN_EMAIL||'',source:data?'dashboard':'server-environment'});}
  catch{return sendJson(res,503,{error:'Penyimpanan akun Admin tidak tersedia.'});}
 }
 if(req.method!=='PUT'){res.setHeader('Allow','GET, PUT');return sendJson(res,405,{error:'Metode tidak diizinkan.'});}
 if(!isSameOriginRequest(req))return sendJson(res,403,{error:'Permintaan lintas situs ditolak.'});
 if(!(await hasValidSession(req)))return sendJson(res,401,{error:'Sesi Admin tidak valid. Silakan login ulang.'});
 const b=req.body&&typeof req.body==='object'&&!Array.isArray(req.body)?req.body:{};
 const currentEmail=String(b.currentEmail||'').trim().toLowerCase(),currentPassword=String(b.currentPassword||''),currentPin=String(b.currentPin||'');
 const email=String(b.email||'').trim().toLowerCase(),password=String(b.password||''),pin=String(b.pin||'');
 if(!validEmail(email))return sendJson(res,400,{error:'Format email baru tidak valid.'});
 if(password.length<12||password.length>128)return sendJson(res,400,{error:'Kata sandi baru minimal 12 karakter dan maksimal 128 karakter.'});
 if(!/^\d{6,12}$/.test(pin))return sendJson(res,400,{error:'PIN baru harus 6–12 digit angka.'});
 try{
  const raw=await command([['GET',KEY]]);
  const existing=raw?JSON.parse(raw):null;
  const expectedEmail=existing?.email||String(process.env.ADMIN_EMAIL||'').trim().toLowerCase();
  const emailOk=constantTimeEqual(currentEmail,expectedEmail);
  const passOk=existing?verify(currentPassword,existing.password):constantTimeEqual(currentPassword,process.env.ADMIN_PASSWORD||'');
  const pinOk=existing?verify(currentPin,existing.pin):constantTimeEqual(currentPin,process.env.ADMIN_PIN||'');
  if(!(emailOk&passOk&pinOk))return sendJson(res,401,{error:'Kredensial saat ini tidak cocok.'});
  const next={version:1,email,password:hash(password),pin:hash(pin),updatedAt:new Date().toISOString()};
  await command([[ 'SET',KEY,JSON.stringify(next)],['SET',VERSION_KEY,String(Date.now())]]);
  res.setHeader('Set-Cookie','qr_admin_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
  return sendJson(res,200,{saved:true,email,reauthenticationRequired:true,message:'Kredensial berhasil diperbarui. Semua sesi Admin lama telah dinonaktifkan. Login kembali dengan kredensial baru.'});
 }catch{return sendJson(res,503,{error:'Gagal menyimpan kredensial ke Redis. Tidak ada perubahan yang dikonfirmasi.'});}
};
