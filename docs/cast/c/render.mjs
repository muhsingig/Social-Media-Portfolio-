// node docs/cast/c/render.mjs sketches|cast [zoomIds...]
import {chromium} from '@playwright/test';import {writeFileSync} from 'node:fs';import {fileURLToPath,pathToFileURL} from 'node:url';
const dir=new URL('./',import.meta.url),what=process.argv[2];
const {html}=await import(`./${what}.mjs`);writeFileSync(new URL(what+'.html',dir),html);
const b=await chromium.launch();const pg=await b.newPage({viewport:{width:what=='cast'?1800:1600,height:1200}});
await pg.goto(pathToFileURL(fileURLToPath(new URL(what+'.html',dir))).href);
await pg.screenshot({path:fileURLToPath(new URL(what+'.png',dir)),fullPage:true});await b.close();
