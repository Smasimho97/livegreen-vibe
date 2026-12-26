import {site} from '../web/site.mjs'
import {configured} from '../web/delivery.mjs'

export function render(request, options=process.env){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}})
  const url=new URL(request.url)
  if(url.pathname==='/api/page'){
    const path=url.searchParams.get('__page')||''
    if(!/^[A-Za-z0-9./-]*$/.test(path)||path.includes('..'))return new Response(null,{status:404})
    url.pathname='/'+path.replace(/^[/]+/,'')
  }
  url.searchParams.delete('__page')
  const page=site(new Request(url,{headers:request.headers}),configured(options))
  if(options.VERCEL_ENV!=='production')page.headers.set('X-Robots-Tag','noindex, nofollow')
  if(request.method==='HEAD')return new Response(null,{status:page.status,headers:page.headers})
  return page
}
export default {fetch(request){return render(request)}}
