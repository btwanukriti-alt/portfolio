// node states.mjs <outdir>: the app states used by the walkthroughs on the case study (PhonePlay), as framed phones.
// Each state is a rebuilt screen from story.html with one change, the result of the tap before it.
import {createRequire} from 'module'
import {execSync} from 'child_process'
import {fileURLToPath} from 'url'
const {chromium} = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright')
const out = process.argv[2]
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 600, height: 1000 }, deviceScaleFactor: 2 })
p.on('pageerror', e => console.log('ERR', e.message))
await p.goto('file://' + fileURLToPath(new URL('story.html', import.meta.url)))
await p.evaluate(() => document.fonts.ready)
await p.waitForTimeout(1500)
// The chart's last bar is today, so it has to match the ring: 1,600 ml is 6 glasses of 250 ml.
const today = n => p.evaluate(n => bars('c-water', [8, 9, 7, 10, 11, 9, n], 12, 12, ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'], 6, (v, s) => (s ? '#2F6FE0' : '#9DBFFF'), '', n + ' glasses', 'Goal 12'), n)
const STATES = ['home', 'log', 'water', 'water-added', 'gym', 'classes', 'classes-booked', 'plans', 'plan']
for (const s of STATES) {
  await today(s === 'water-added' ? 7 : 6)
  const info = await p.evaluate(s => {
    document.getElementById('stage')?.remove()
    const id = { home: 's-home', log: 's-log', water: 's-water', 'water-added': 's-water', gym: 's-gymact', classes: 's-gymev', 'classes-booked': 's-gymev', plans: 's-wo', plan: 's-wd' }[s]
    const sc = document.getElementById(id).cloneNode(true)
    sc.removeAttribute('id')
    // every screen fills the phone, so the tab bar stays at the bottom
    if (sc.querySelector('.nav')) sc.style.height = '874px'
    if (s === 'water-added') {
      const ring = [...sc.querySelectorAll('.big2 > svg circle')].pop()
      const len = 2 * Math.PI * +ring.getAttribute('r')
      ring.setAttribute('stroke-dasharray', `${(len * 1850 / 3000).toFixed(1)} ${len.toFixed(1)}`)
      sc.querySelector('.big2 .c b').textContent = '1,850 ml'
      sc.querySelector('.pillrow u').textContent = '1,150 ml to go'
    }
    if (s === 'classes-booked') {
      const c = sc.querySelector('.cls'), done = sc.querySelectorAll('.cls')[2].querySelector('.btn').cloneNode(true)
      c.querySelector('.btn').replaceWith(done)
      c.querySelector('.cap2 i').style.width = '55%'
      c.querySelector('.cap2 b').textContent = '9 spots left'
    }
    const d = document.createElement('div')
    d.id = 'stage'
    d.style.cssText = 'position:fixed;left:0;top:0;padding:20px;z-index:99'
    d.innerHTML = '<div class="phone" style="box-shadow:none"><span class="isl"></span><div class="scr"></div></div>'
    d.querySelector('.scr').appendChild(sc)
    document.body.appendChild(d)
    document.documentElement.style.background = document.body.style.background = 'transparent'
    ;[...document.body.children].forEach(x => { if (x !== d) x.style.visibility = 'hidden' })
    const ph = d.querySelector('.phone').getBoundingClientRect()
    const at = el => { const r = el.getBoundingClientRect(); return [Math.round((r.left + r.width / 2 - ph.left) / ph.width * 1000) / 10, Math.round((r.top + r.height / 2 - ph.top) / ph.height * 1000) / 10] }
    const pick = { home: ['.nav .n:nth-child(2)', '.btn'], log: ['.tile:nth-child(2)'], water: ['.step .rb:last-child'], gym: ['.tabs2 span:nth-child(2)'], classes: ['.cls .btn'], plans: ['.wc'], plan: ['.cta'] }[s] || []
    return pick.map(q => [q, sc.querySelector(q) && at(sc.querySelector(q))])
  }, s)
  console.log(s, JSON.stringify(info))
  await (await p.$('#stage .phone')).screenshot({ path: `${out}/${s}.png`, omitBackground: true })
}
await b.close()
