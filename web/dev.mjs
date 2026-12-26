import {createServer} from 'node:http'
import {readFileSync,statSync} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
import {render} from '../api/page.js'
import api from '../api/inquiry.js'
const root=resolve(process.argv.includes('--dist')?'dist':'public')
const mime={'.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.pdf':'application/pdf','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.woff':'font/woff','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'}
export const localServer=()=>createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost:'+ (req.socket.localPort||4173))
  const path=resolve(root,'.'+decodeURIComponent(url.pathname))
  if(path.startsWith(root+sep)&&!['/sitemap.xml','/robots.txt'].includes(url.pathname)&&['GET','HEAD'].includes(req.method)){
   let file=false;try{file=statSync(path).isFile()}catch{}
   if(file){res.writeHead(200,{'content-type':mime[extname(path)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:readFileSync(path));return}
  }
  const options={method:req.method,headers:req.headers}
  if(!['GET','HEAD'].includes(req.method)){
   const chunks=[];let total=0
   for await(const chunk of req){total+=chunk.length;if(total>24000){res.writeHead(413);res.end();return}chunks.push(chunk)}
   options.body=Buffer.concat(chunks)
  }
  const request=new Request(url,options)
  const response=url.pathname==='/api/inquiry'?await api.fetch(request):render(request)
  res.writeHead(response.status,Object.fromEntries(response.headers))
  res.end(Buffer.from(await response.arrayBuffer()))
 }catch{res.writeHead(400);res.end('Request could not be processed.')}
})
if(process.argv[1]&&resolve(process.argv[1])===resolve('web/dev.mjs')){
 const port=Number(process.env.PORT||4173)
 localServer().listen(port,'0.0.0.0',()=>console.log('LiveGreen available on port '+port))
}
