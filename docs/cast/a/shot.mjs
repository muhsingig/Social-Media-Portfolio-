import {chromium} from '@playwright/test';import path from 'node:path';
const [,,html,png,w='1800',h='1200',sel]=process.argv;const b=await chromium.launch();
const pg=await b.newPage({viewport:{width:+w,height:+h}});await pg.goto('file:///'+path.resolve(html).replace(/\\/g,'/'));
if(sel)await pg.locator(sel).screenshot({path:png});else await pg.screenshot({path:png,fullPage:true});await b.close();
