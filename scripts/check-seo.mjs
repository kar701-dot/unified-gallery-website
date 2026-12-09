import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('dist');
let htmlCount=0, failures=[];
async function walk(dir){for(const ent of await readdir(dir,{withFileTypes:true})){const full=path.join(dir,ent.name);if(ent.isDirectory())await walk(full);else if(ent.name==='index.html'||ent.name==='404.html'){htmlCount++;const html=await readFile(full,'utf8');for(const [name,pattern] of [['title',/<title>[^<]+<\/title>/],['description',/<meta name="description" content="[^"]+"/],...(full.endsWith('404.html')?[]:[['canonical',/<link rel="canonical" href="https?:\/\//]]),['robots',/<meta name="robots" content="/]])if(!pattern.test(html))failures.push(`${path.relative(root,full)} missing ${name}`);if(!html.includes('application/ld+json'))failures.push(`${path.relative(root,full)} missing JSON-LD`);}}}
await walk(root);for(const required of ['sitemap.xml','robots.txt','image-sitemap.xml'])try{await readFile(path.join(root,required));}catch{failures.push(`missing ${required}`)}
console.log(`Checked ${htmlCount} prerendered HTML documents.`);if(failures.length){console.error(failures.join('\n'));process.exit(1)}console.log('SEO smoke checks passed.');
