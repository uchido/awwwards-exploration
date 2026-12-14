// Download assets from fineacts.co via headless Chromium + CDP (site blocks curl/python TLS fingerprints)
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const PORT = 9333;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function http(method, url) {
  const res = await fetch(url, { method });
  return res.json();
}

async function launchBrowser() {
  try { await http('GET', `http://127.0.0.1:${PORT}/json/version`); return null; } catch (e) {}
  const child = spawn('chromium-browser', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*',
    '--user-agent=' + UA, 'about:blank'
  ], { stdio: 'ignore', detached: true });
  child.unref();
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    try { await http('GET', `http://127.0.0.1:${PORT}/json/version`); return child; } catch (e) {}
  }
  throw new Error('browser did not start');
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    const listeners = [];
    let id = 0;
    ws.onopen = () => resolve({
      send(method, params = {}) {
        return new Promise((res, rej) => {
          const mid = ++id;
          pending.set(mid, { res, rej });
          ws.send(JSON.stringify({ id: mid, method, params }));
        });
      },
      on(fn) { listeners.push(fn); },
      close() { try { ws.close(); } catch (e) {} }
    });
    ws.onerror = e => reject(new Error('ws error'));
    ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) {
        listeners.forEach(fn => fn(msg));
      }
    };
  });
}

async function main() {
  const listFile = process.argv[2];
  const lines = fs.readFileSync(listFile, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
  const outMap = {};
  lines.forEach(l => {
    const [url, dest] = l.split(/\s+→\s+|\s+/);
    outMap[url] = dest;
  });

  await launchBrowser();
  const targets = await http('GET', `http://127.0.0.1:${PORT}/json/list`);
  const page = targets.find(t => t.type === 'page');
  const c = await connect(page.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Network.enable');
  await c.send('Network.setUserAgentOverride', { userAgent: UA });

  const bodies = new Map();
  c.on(msg => {
    if (msg.method === 'Network.responseReceived') {
      const r = msg.params.response;
      if (r.url.startsWith('https://fineacts.co') && (r.mimeType.includes('image') || r.mimeType.includes('font') || r.mimeType.includes('json') || r.mimeType.includes('javascript') || r.mimeType.includes('css'))) {
        bodies.set(r.url, msg.params.requestId);
      }
    }
  });

  let ok = 0, fail = 0;
  for (const line of lines) {
    const idx = line.indexOf(' → ');
    const url = idx > 0 ? line.slice(0, idx) : line.split(/\s+/)[0];
    const dest = idx > 0 ? line.slice(idx + 3) : outMap[url];
    if (!dest) { console.log('bad line:', line); continue; }
    if (fs.existsSync(dest) && fs.statSync(dest).size > 50) { console.log('skip', dest); ok++; continue; }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let done = false;
    for (let attempt = 0; attempt < 3 && !done; attempt++) {
      try {
        bodies.clear();
        await c.send('Page.navigate', { url });
        const t0 = Date.now();
        while (Date.now() - t0 < 25000) {
          if (bodies.has(url)) break;
          await sleep(150);
        }
        await sleep(400);
        const reqId = bodies.get(url);
        if (!reqId) throw new Error('no response captured');
        const { base64Encoded, body } = await c.send('Network.getResponseBody', { requestId: reqId });
        const buf = Buffer.from(body, base64Encoded ? 'base64' : 'utf8');
        if (buf.length < 50) throw new Error('body too small: ' + buf.length);
        fs.writeFileSync(dest, buf);
        console.log('OK  ' + String(buf.length).padStart(8) + '  ' + dest);
        ok++; done = true;
      } catch (e) {
        console.log('   attempt ' + (attempt + 1) + ' failed: ' + e.message);
        await sleep(2000);
      }
    }
    if (!done) { console.log('FAIL ' + url); fail++; }
    await sleep(600);
  }
  console.log(`done ok=${ok} fail=${fail}`);
  c.close();
  process.exit(fail > 0 ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(2); });
