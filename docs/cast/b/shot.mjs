// run from project root: node docs/cast/b/shot.mjs sketches|cast
import {chromium} from '@playwright/test'; import path from 'node:path'; import {writeFileSync} from 'node:fs'; import {pathToFileURL} from 'node:url';
const n=process.argv[2], dir=path.resolve('docs/cast/b');
const {html,w}=await import(pathToFileURL(path.join(dir,n+'.mjs')).href); writeFileSync(path.join(dir,n+'.html'),html);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto(pathToFileURL(path.join(dir,n+'.html')).href);
await p.screenshot({path:path.join(dir,n+'.png'),fullPage:true});
for(const i of process.argv.slice(3)){const e=p.locator('.g .b').nth(+i);await e.screenshot({path:path.join(process.env.TEMP,`b-${n}-${i}.png`)})}
await b.close();
