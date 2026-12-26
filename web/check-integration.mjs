import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {localServer} from './dev.mjs'
const config=JSON.parse(readFileSync('vercel.json','utf8'))
assert.equal(config.framework,null)
assert.equal(config.outputDirectory,'dist')
assert.equal(config.buildCommand,'npm run build')
const server=localServer()
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
try {
 const origin='http://127.0.0.1:'+server.address().port
 for(const path of ['/','/zh/','/urban-adus','/hospitality','/developers-builders.html','/zh/contact.html','/resources']){
  const response=await fetch(origin+path)
  assert.equal(response.status,200,path)
  assert.match(await response.text(),/LiveGreen/)
 }
 let r=await fetch(origin+'/media/leaf.webp')
 assert.equal(r.headers.get('content-type'),'image/webp')
 r=await fetch(origin+'/contact?project=urban-adus&model=california-800')
 assert.match(await r.text(),/value="california-800" checked/)
 r=await fetch(origin+'/guides/haven-450.pdf',{redirect:'manual'})
 assert.equal(r.status,302)
 assert.equal(r.headers.get('location'),'/adu-catalogue?model=haven-450')
 r=await fetch(origin+'/api/inquiry')
 assert.equal(r.status,405)
 r=await fetch(origin+'/nonexistent')
 assert.equal(r.status,404)
 console.log('Integration smoke checks passed against the local HTTP server.')
} finally {await new Promise(resolve=>server.close(resolve))}
