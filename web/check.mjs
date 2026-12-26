import {site} from './site.mjs'
import {strict as assert} from 'node:assert'
import {existsSync,statSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const host="https://livegreen.test", get=(url,h={})=>site(new Request(new URL(url,host),{headers:h}))
const paths=[...(await get('/sitemap.xml').text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(a=>new URL(a[1]).pathname)
let photos=new Set(),hashes=new Set(),files=new Set(),links=0,checks=0
for (const path of paths) {
  const r=get(path);assert.equal(r.status,200,path)
  const html=await r.text()
  assert(!html.includes("undefined"),path);assert.equal(html.match(/<h1>/g)?.length,1,path)
  const old=get(path.endsWith('/')?path+'index.html':path+'.html'); assert.equal(old.status,200)
  for (const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(href.startsWith('mailto:'))continue
   const url=new URL(href.replaceAll('&amp;','&'),host+path), file='public'+url.pathname
   if(existsSync(file)&&statSync(file).isFile()){files.add(file);continue}
   const next=get(url);assert.equal(next.status,200,path+' -> '+href)
   if(url.hash)assert((await next.text()).includes('id="'+url.hash.slice(1)+'"'),path+' -> '+href)
   links++
  }
  for (const [,img] of html.matchAll(/src="(\/media\/[a-z]+-\d+\.webp)"/g)){
    const name=img.split('-')[0]
    const hash=createHash("sha256").update(readFileSync('public'+img)).digest('hex')
    assert(!photos.has(name),'duplicate placement '+img)
    assert(!hashes.has(hash),'duplicate photo '+img)
    photos.add(name);hashes.add(hash)
  }
  for(const [,img] of html.matchAll(/(\/media\/[a-z]+-\d+\.webp) /g)){assert(existsSync('public'+img),img);files.add('public'+img)}
  for(const [suffix,h] of [['?lite=1',{}],['',{'Save-Data':'on'}],['',{ECT:'2g'}]]){
   let lite=await get(path+suffix,h).text()
   for(const [,img] of lite.matchAll(/(\/media\/[a-z]+-\d+\.webp)/g)){assert(statSync('public'+img).size<=40000,img);checks++}
   assert(lite.includes('lite=0'),path)
   assert(lite.includes('technologies?lite=1'),path)
  }
}
assert.equal(get('/missing-test').status,404)
console.log({routes:paths.length,internalLinks:links,photos:photos.size,distinctFiles:hashes.size,files:files.size,lowDataChecks:checks})
for(const p of ['/','/zh/']){
 const small=[...(await get(p+'?lite=1').text()).matchAll(/src="(\/media\/[a-z]+-\d+\.webp)"/g)].map(a=>statSync('public'+a[1]).size)
 console.log('Low data',p,'total photographs, bytes',small.reduce((a,b)=>a+b,0),small)
}

import {modelNames} from './catalogue.mjs'
for(const base of ['/','/zh/']){
 const home=await get(base).text(), listing=await get(base+'urban-adus').text()
 assert(!home.split('<footer>')[0].includes('manufacturing-partners'))
 assert(home.includes('manufacturing-partners'))
 assert(!listing.includes('View floor plan'))
 assert.equal((listing.match(/class="tile model"/g)||[]).length,3)
 for(const k of Object.keys(modelNames)){
  const selection=await get(base+'adu-catalogue?model='+k).text()
  assert.equal(selection,await get(base+'contact?project=urban-adus&model='+k).text())
  assert.equal((selection.match(/ checked/g)||[]).length,1)
  assert(selection.includes('value="'+k+'" checked'))
  assert.equal(get(base+'guides/'+k+'.pdf').headers.get('Location'),base+'adu-catalogue?model='+k)
 }
 assert.equal(((await get(base+'adu-catalogue').text()).match(/ checked/g)||[]).length,3)
}
