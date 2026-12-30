/** Serves /dist and runs the browser tests against it. Build first. Extra words are passed on: npm run e2e -- --project=phone */
import { spawn } from 'node:child_process';
import { serve } from './serve.mjs';
const port = 4322 + Math.floor(Math.random() * 300); const s = await serve(port);
const c = spawn(process.execPath, ['node_modules/@playwright/test/cli.js', 'test', ...process.argv.slice(2)], { stdio: 'inherit', env: { ...process.env, BASE: `http://127.0.0.1:${port}` } });
c.on('exit', (code) => { s.close(); s.closeAllConnections(); process.exit(code ?? 1); });
