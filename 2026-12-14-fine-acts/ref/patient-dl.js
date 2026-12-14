// Patient asset downloader via headless Chromium CDP. Waits out rate limits.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const PORT = 9333;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const INITIAL_WAIT = parseInt(process.argv[3] || '0', 10); // ms to wait before starting
const GAP = parseInt(process.argv[4] || '12000', 10);     // ms between requests
const RETRY_WAIT = parseInt(process.argv[5] || '120000', 10);

const sleep = ms => new Promise(r => setTimeout(r, ms));
const http = async (m, u) => (await fetch(u, { method: m })).json();

async function launchBrowser() {
  try { await http('GET', `http://127.0.0.1:${PORT}/json/version`); return; } catch (e) {}
  const child = spawn('chromium-browser', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*',
    '--user-agent=' + UA, 'about:blank'
  ], { stdio: 'ignore', detached: true });
  child.unref();
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    try { await http('GET', `http://127.0.0.1:${PORT}/json/version`); return; } catch (e) {}
  }
  throw new Error('browser did not start');
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map(); const listeners = []; let id = 0;
    ws.onopen = () => resolve({
      send(method, params = {}) {
        return new Promise((res, rej) => {
          const mid = ++id; pending.set(mid, { res, rej });
          ws.send(JSON.stringify({ id: mid, method, params }));
        });
      },
      on(fn) { listeners.push(fn); },
      close() { try { ws.close(); } catch (e) {} }
    });
    ws.onerror = () => reject(new Error('ws error'));
    ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) listeners.forEach(fn => fn(msg));
    };
  });
}

async function main() {
  const items = fs.readFileSync(process.argv[2], 'utf8').split('\n')
    .map(s => s.trim()).filter(Boolean)
    .map(l => { const i = l.indexOf(' → '); return { url: l.slice(0, i), dest: l.slice(i + 3) }; });

  await launchBrowser();
  const targets = await http('GET', `http://127.0.0.1:${PORT}/json/list`);
  const page = targets.find(t => t.type === 'page');
  const c = await connect(page.webSocketDebuggerUrl);
  await c.send('Page.enable'); await c.send('Network.enable');
  await c.send('Network.setUserAgentOverride', { userAgent: UA });

  let current = null;
  const events = { got: null, fail: null };
  c.on(msg => {
    if (msg.method === 'Network.responseReceived' && current && msg.params.response.url === current) events.got = msg.params.requestId;
    if (msg.method === 'Network.loadingFailed' && current) events.fail = msg.params.errorText;
  });

  async function fetchOne(url, dest) {
    events.got = null; events.fail = null; current = url;
    await c.send('Page.navigate', { url });
    const t0 = Date.now();
    while (Date.now() - t0 < 20000) { if (events.got || events.fail) break; await sleep(200); }
    await sleep(300);
    current = null;
    if (!events.got) return { ok: false, err: events.fail || 'timeout' };
    try {
      const b = await c.send('Network.getResponseBody', { requestId: events.got });
      const buf = Buffer.from(b.body, b.base64Encoded ? 'base64' : 'utf8');
      if (buf.length < 40) return { ok: false, err: 'small ' + buf.length };
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      return { ok: true, size: buf.length };
    } catch (e) { return { ok: false, err: e.message }; }
  }

  if (INITIAL_WAIT > 0) { console.log('waiting ' + (INITIAL_WAIT / 1000) + 's before starting...'); await sleep(INITIAL_WAIT); }

  let pending = items.slice();
  let round = 0;
  while (pending.length && round < 6) {
    round++;
    console.log('--- round ' + round + ' (' + pending.length + ' left) ---');
    const failed = [];
    for (const it of pending) {
      if (fs.existsSync(it.dest) && fs.statSync(it.dest).size > 40) { console.log('skip ' + it.dest); continue; }
      const r = await fetchOne(it.url, it.dest);
      if (r.ok) console.log('OK  ' + String(r.size).padStart(8) + '  ' + it.dest);
      else { console.log('ERR ' + r.err + '  ' + it.url); failed.push(it); }
      await sleep(GAP);
    }
    if (!failed.length) break;
    pending = failed;
    if (round < 6) { console.log('sleeping ' + (RETRY_WAIT / 1000) + 's before retrying ' + failed.length + ' files'); await sleep(RETRY_WAIT); }
  }
  console.log('DONE remaining=' + pending.length);
  c.close();
  process.exit(pending.length ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(2); });
