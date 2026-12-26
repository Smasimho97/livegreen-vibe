import {cpSync,rmSync,existsSync} from 'node:fs'
import {resolve} from 'node:path'
const output=resolve('dist')
rmSync(output,{force:true,recursive:true})
cpSync('public',output,{recursive:true})
// The handler produces the sitemap and robots response for the actual requested origin.
// Retain their previous source copies, but never serve the outdated static files.
for(const name of ['robots.txt','sitemap.xml'])rmSync(resolve(output,name),{force:true})
if(existsSync(resolve(output,'index.html')))throw new Error('Unexpected static index shadowing the page function')
console.log('Static assets built into dist. All pages are served by the new route handler.')
