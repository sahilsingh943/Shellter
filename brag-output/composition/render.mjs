// Usage: node render.mjs <out-dir> <workers> [times...]   Without times it renders the whole film with 4 samples per frame.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const [dir, workers, ...times] = process.argv.slice(2)
const fps = 60, seconds = 24, samples = 4
mkdirSync(dir, { recursive: true })
// Half of each frame is exposed, like a film camera with a 180 degree shutter.
const jobs = times.length ? times.map((t) => [Number(t), `t${t}`]) : Array.from({ length: fps * seconds * samples }, (_, i) => [(Math.floor(i / samples) + (i % samples) / samples / 2) / fps, String(i).padStart(5, '0')])
// FROM and TO, in seconds, render only a part again.
const { FROM = 0, TO = seconds } = process.env
jobs.splice(0, jobs.length, ...jobs.filter(([t]) => t >= FROM && t < TO))
const total = jobs.length, sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function worker(n) {
  const port = 9400 + n
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--user-data-dir=${dir}/../chrome-${n}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' })
  try {
    let page
    for (let i = 0; i < 80 && !page; i++) { await sleep(150); page = await fetch(`http://localhost:${port}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page')).catch(() => null) }
    const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r })
    let id = 0; const wait = new Map()
    ws.onmessage = ({ data }) => { const m = JSON.parse(data); wait.get(m.id)?.(m); wait.delete(m.id) }
    const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
    const run = async (expression) => { const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true }); if (result?.exceptionDetails) throw new Error(result.exceptionDetails.exception.description) }
    await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false })
    await send('Page.navigate', { url: `${pathToFileURL(import.meta.dirname)}/index.html#render` })
    await sleep(700); await run('window.ready')
    for (let job; (job = jobs.shift());) {
      await run(`seek(${job[0]})`)
      const { result } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 94, optimizeForSpeed: true })
      writeFileSync(`${dir}/${job[1]}.jpg`, Buffer.from(result.data, 'base64'))
      if (jobs.length % 960 === 0) console.log(total - jobs.length, 'of', total)
    }
  } finally { chrome.kill() }
}
const start = Date.now()
await Promise.all(Array.from({ length: Number(workers) }, (_, n) => worker(n)))
console.log(`${total} pictures in ${((Date.now() - start) / 1000).toFixed(1)} s`); process.exit()
