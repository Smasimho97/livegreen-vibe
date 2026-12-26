import {modelNames,roles} from './catalogue.mjs'
import {randomUUID} from 'node:crypto'

const inbox='info@livegreeninternational.com'
const types={project:'Project inquiry',catalogue:'ADU catalogue request',partner:'Partner inquiry'}
const reply=(status,reference)=>Response.json(reference?{ok:true,reference}:{ok:false},{
  status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex',...(status===405?{Allow:'POST'}:{})}
})

export function configured(env){
  return Boolean(env.LIVEGREEN_INQUIRY_DELIVERY==='zoho' && env.ZOHO_CLIENT_ID && env.ZOHO_CLIENT_SECRET &&
    env.ZOHO_REFRESH_TOKEN && /^\d+$/.test(env.ZOHO_MAIL_ACCOUNT_ID||''))
}
function inquiry(data){
  if(!data||typeof data!=='object'||data.website)return
  const read=(field,n=180)=>typeof data[field]==='string'?data[field].trim().slice(0,n).replace(/[\u0000-\u001F\u007F]/g,' '):''
  const type=read('type'),name=read('name',100),email=read('email',240),organisation=read('organisation'),location=read('location')
  if(!Object.hasOwn(types,type)||!name||!organisation||!location||!/^[^@\s,;?&#<>]+@[^@\s,;?&#<>]+\.[^@\s,;?&#<>]+$/.test(email))return
  let category=read('category',120), details=read('details',650)
  const message=read('message',type==='catalogue'?1200:2500)
  if(type==='catalogue'){
    const keys=data.collections, role=read('role',20)
    if(!Array.isArray(keys)||!keys.length||keys.length>3||!keys.every(k=>typeof k==='string'&&Object.hasOwn(modelNames,k))||!Object.hasOwn(roles,role))return
    category=[...new Set(keys)].map(key=>modelNames[key]).join(', ')
    details=[roles[role][0],read('volume',65)].filter(Boolean).join(' · ')
  }else if(!message||!category)return
  return {type,name,email,organisation,location,category,details,message,language:data.language==='zh'?'Chinese':'English'}
}

export async function submit(req,env=process.env,send=fetch){
  if(req.method!=='POST')return reply(405)
  if(req.headers.get('sec-fetch-site')==='cross-site'||req.headers.get('origin')!==new URL(req.url).origin)return reply(403)
  if(req.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return reply(415)
  if(!configured(env))return reply(503)
  if(Number(req.headers.get('content-length'))>24000)return reply(413)
  let item
  try{
    const raw=await req.text()
    if(raw.length>12500)return reply(413)
    item=inquiry(JSON.parse(raw))
  }catch{return reply(400)}
  if(!item)return reply(400)
  const reference='LG-'+randomUUID().slice(0,13).toUpperCase()
  const subject='LiveGreen | '+types[item.type]+' | '+reference
  const content=[
    types[item.type]+' · '+reference,'',
    'Company: '+item.organisation,'Contact: '+item.name,'Work email: '+item.email,
    'Location: '+item.location,'Language: '+item.language,'Request: '+item.category,
    'Details: '+item.details,'Notes: '+item.message,'',
    item.type==='catalogue'?'Review the request and attach the selected catalogues when replying.':'Please review the inquiry and reply to the contact above.'
  ].join('\n')
  // The service can send only to the LiveGreen mailbox. Never log customer details or tokens.
  try{
    const auth=await send('https://accounts.zoho.com/oauth/v2/token',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(5500),
      body:new URLSearchParams({client_id:env.ZOHO_CLIENT_ID,client_secret:env.ZOHO_CLIENT_SECRET,
        refresh_token:env.ZOHO_REFRESH_TOKEN,grant_type:'refresh_token'})
    })
    if(!auth.ok)return reply(502)
    const {access_token}=await auth.json()
    if(!access_token||typeof access_token!=='string')return reply(502)
    const r=await send('https://mail.zoho.com/api/accounts/'+env.ZOHO_MAIL_ACCOUNT_ID+'/messages',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(8500),
      headers:{'Content-Type':'application/json',Authorization:'Zoho-oauthtoken '+access_token},
      body:JSON.stringify({fromAddress:inbox,toAddress:inbox,subject,content,mailFormat:'plaintext',encoding:'UTF-8'})
    })
    if(!r.ok||Number((await r.json())?.status?.code)!==200)return reply(502)
    return reply(201,reference)
  }catch{return reply(502)}
}
