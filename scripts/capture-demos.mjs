// Captures real frames of the live demo sites with headless Edge (Chrome DevTools Protocol).
// node scripts/capture-demos.mjs assets-src/captures   (then run scripts/prepare-media.ps1)
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9341;
const W = 1600, H = 1000;

// clean: hides the page text and keeps only the WebGL canvas (a real frame of the live scene).
const jobs = [
  { name: "vetta", url: "https://vetta-4634.vercel.app/?q=medium", stops: [0, 0.37, 0.56, 0.745, 0.99], wait: 45000 },
  { name: "vetta-clean", url: "https://vetta-4634.vercel.app/?q=high", stops: [0, 0.33, 0.41, 0.56, 0.7, 0.99], wait: 45000, clean: true },
  { name: "vyro", url: "https://vyro-website-snowy.vercel.app/", stops: [0, 0.2, 0.5, 0.8, 0.99], wait: 9000 },
  { name: "ponente", url: "https://ponente-two.vercel.app/?set=desktop", stops: [0, 0.08, 0.2, 0.45, 0.7], wait: 40000 },
  { name: "nova", url: "https://nova-water-five.vercel.app/", stops: [0, 0.3, 0.6], wait: 8000 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const edge = spawn(EDGE, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--window-size=${W},${H}`,
  "--user-data-dir=" + join(out, ".profile"), "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist",
  "--hide-scrollbars", "--mute-audio", "about:blank",
], { stdio: "ignore" });

let ws, id = 0;
const pending = new Map();
function send(method, params = {}, sessionId) {
  return new Promise((res, rej) => {
    const msg = { id: ++id, method, params };
    if (sessionId) msg.sessionId = sessionId;
    pending.set(msg.id, { res, rej });
    ws.send(JSON.stringify(msg));
  });
}

try {
  let ver;
  for (let i = 0; i < 40 && !ver; i++) {
    await sleep(250);
    try { ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch {}
  }
  ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.rej(new Error(m.error.message)) : p.res(m.result);
    }
  };
  for (const job of jobs) {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId: s } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, s);
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false }, s);
    await send("Page.navigate", { url: job.url }, s);
    await sleep(job.wait);
    for (const [i, stop] of job.stops.entries()) {
      const expr = `(async()=>{const h=document.documentElement.scrollHeight-innerHeight;const t=Math.round(h*${stop});let y=scrollY;for(let k=0;k<40;k++){y+=(t-y)/4;scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}scrollTo(0,t);return [t,h];})()`;
      const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }, s);
      await sleep(3500);
      if (job.clean) {
        await send("Runtime.evaluate", { expression: "document.head.insertAdjacentHTML('beforeend','<style>body *{visibility:hidden!important}canvas{visibility:visible!important}</style>')" }, s);
        await sleep(600);
      }
      const shot = await send("Page.captureScreenshot", { format: "png" }, s);
      const file = join(out, `${job.name}-${i}.png`);
      writeFileSync(file, Buffer.from(shot.data, "base64"));
      console.log(file, JSON.stringify(r.result.value));
    }
    await send("Target.closeTarget", { targetId });
  }
} catch (e) {
  console.error("capture failed:", e.message);
} finally {
  ws?.close();
  edge.kill();
}

