import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {render} from '../api/page.js'
import {submit} from './delivery.mjs'
import {runInNewContext} from 'node:vm'
import route from '../api/inquiry.js'
const base='https://test.example.com'
const test={LIVEGREEN_INQUIRY_DELIVERY:'zoho',ZOHO_CLIENT_ID:'mock',ZOHO_CLIENT_SECRET:'mock',ZOHO_MAIL_ACCOUNT_ID:'1234',ZOHO_REFRESH_TOKEN:'test'}
function view(path,env={},headers={}){
 const input=new URL(path,base)
 input.searchParams.set('__page',input.pathname.slice(1)||'index')
 input.pathname='/api/page'
 return render(new Request(input,{headers}),env)
}
const urls=[...(await view('/sitemap.xml').text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
assert.equal(urls.length,40)
for(const path of urls){
 let res=view(path)
 assert.equal(res.status,200,path)
 assert.match(res.headers.get('X-Robots-Tag'),/noindex/)
 const html=await res.text()
 assert(!html.includes('cloudflare:workers')&&!html.includes('chatgpt.site')&&!html.includes('ZOHO_'))
 if(html.includes('<form ')){
  assert(html.includes('data-email-mode="draft"'))
  assert(html.includes('Prepare email')||html.includes('准备邮件'))
  assert(!(await view(path,test).text()).includes('data-email-mode="draft"'))
 }
}
assert.equal(view('/about.html').status,200)
assert.equal(view('/catalogue-requests').status,404)
assert.equal(view('/guides/haven-450.pdf').headers.get('location'),'/adu-catalogue?model=haven-450')
assert((await view('/robots.txt').text()).includes(base+'/sitemap.xml'))
assert((await view('/',{}, {'Save-Data':'on'}).text()).includes('lite=0'))
assert((await view('/contact?project=urban-adus&model=california-800').text()).includes('value="california-800" checked'))
assert.equal(view('/invalid').status,404)
const data={organisation:'Example Builders',email:'test@example.com',location:'California',name:'Sample',category:'Panel construction',message:'Sample inquiry',type:'project'}
const make=(item,origin=base)=>new Request(base+'/api/inquiry',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(item)})
const fake=async (url,opts)=>{
 if(url.startsWith('https://accounts.zoho.com/'))return Response.json({access_token:'sample'})
 assert.equal(url,'https://mail.zoho.com/api/accounts/1234/messages')
 const {toAddress,fromAddress,content,subject}=JSON.parse(opts.body)
 assert.equal(toAddress,'info@livegreeninternational.com')
 assert.equal(fromAddress,toAddress)
 assert(!subject.includes(data.email))
 assert(content.includes(data.email))
 if(subject.includes('catalogue'))assert(content.includes('California 800'))
 return Response.json({status:{code:200}})
}
const invalid={...data,type:'catalogue',role:'contractor',collections:['invalid']}
const valid={...invalid,collections:['california-800']}
assert.equal((await route.fetch(new Request(base+'/api/inquiry'))).status,405)
assert.equal((await submit(make(data),{},fake)).status,503)
assert.equal((await submit(make(data,'https://other.example'),test,fake)).status,403)
for(const bad of [invalid,{...data,website:'bot'},{...data,email:'x'},{...data,type:'unsupported'},{...data,organisation:''}]){
 assert.equal((await submit(make(bad),test,fake)).status,400)
}
for(const item of [valid,data,{...data,type:'partner'}]){
 const res=await submit(make(item),test,fake)
 assert.equal(res.status,201)
 assert.match((await res.json()).reference,/^LG-[0-9A-F]{8}-[0-9A-F]{4}$/)
}
assert.equal((await submit(make(data),test,async()=>new Response(null,{status:403}))).status,502)
const broken=await submit(make(data),test,async()=>{throw new Error('simulated timeout')})
assert.equal(broken.status,502)
assert.deepEqual(await broken.json(),{ok:false})

// Execute the actual browser script against a small, isolated form. No network or mail app.
let onSubmit,location={search:'',hash:'',href:''},button={disabled:true},status={replaceChildren(...nodes){this.nodes=nodes}}
const form={dataset:{type:'catalogue',emailMode:'draft'},elements:{role:{selectedOptions:[{textContent:'Contractor'}]}},
 querySelectorAll(){return [{checked:true,closest:()=>({querySelector:()=>({textContent:'California 800'})})}]},
 querySelector(q){return q==='[role=status]'?status:q.includes('button')?button:null},
 addEventListener(k,f){if(k==='submit')onSubmit=f}}
const document={documentElement:{lang:'en'},querySelector(q){return {form,'#toggle':{},header:{},'.lang':{href:'/zh'}}[q]},querySelectorAll:()=>[],addEventListener(){},createElement(){return {style:{},setAttribute(){}}}}
class Fields extends Map{constructor(){super(Object.entries(valid))}getAll(k){return this.get(k)}}
runInNewContext(readFileSync('public/livegreen.js','utf8'),{document,location,window:{fetch:true,FormData:Fields},FormData:Fields,URLSearchParams})
assert.equal(button.disabled,false)
await onSubmit({preventDefault(){}})
assert(location.href.startsWith('mailto:info@livegreeninternational.com?'))
assert(decodeURIComponent(location.href).includes('California 800'))
assert(status.nodes[1].value.includes('Example Builders'))
console.log('All 40 page rewrites, draft email, catalogue selection and simulated delivery tests passed. No messages sent.')
