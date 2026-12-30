#!/usr/bin/env node
// Dose tests: type extreme values into each calculator of the built page and read what it shows.
// Expected values follow the rules the app itself states; change them only when the source changes.
// Run: node dm-guide-src/test-doses.js   ($CHROME = path to a Chromium browser)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const { pathToFileURL } = require('url');

const PAGE = path.resolve(__dirname, '..', 'dm-guide.html');
const BROWSERS = [
  process.env.CHROME || '',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
];
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// Runs inside the page
async function inPage() {
  const fails = [];
  let count = 0;
  const wait = () => new Promise(r => setTimeout(r, 30));
  const $ = (s, root = document) => root.querySelector(s);
  const modal = () => [...document.querySelectorAll('div.fixed.inset-0.z-50')].pop();
  const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '(missing)');
  const type = async (input, value) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await wait();
  };
  const tick = async (input, on) => { if (input.checked !== on) input.click(); await wait(); };
  const open = async (key) => { $(`[data-guide="${key}"]`).click(); await wait(); };
  const close = async () => { [...modal().querySelectorAll('button')].pop().click(); await wait(); };
  const check = (name, ok, got) => {
    count++;
    if (!ok) fails.push(`${name}\n      shows: ${String(got).slice(0, 220)}`);
    const bad = text(modal()).match(/.{0,60}(NaN|Infinity|undefined|(?<![\d.] ?)-\d+(\.\d+)? ?(U\b|ยูนิต|mL)).{0,30}/);
    if (bad) fails.push(`${name}: impossible number on screen\n      shows: ${bad[0]}`);
  };

  // ---- Insulin calculator ----
  await open('insulin');
  const m = modal();
  const tab = async (n) => { [...m.querySelectorAll('button')].find(b => b.textContent.startsWith(n + '.')).click(); await wait(); };
  const weight = m.querySelector('input[type=number]');
  const tdd = $('[data-ins-tdd]', m);

  await tab(3);
  const meal = () => text($('[data-meal-dose]', m));
  const [bg, target, carbs] = [...m.querySelectorAll('input[type=number]')].slice(-3);
  const mealCase = async (name, w, t, g, goal, c, expect) => {
    await type(weight, w); await type(tdd, t); await type(bg, g); await type(target, goal); await type(carbs, c);
    check(`Meal dose, ${name}`, expect.test(meal()), meal());
  };
  // 60 kg gives TDD 30: 1 U per 17 g, 1 U lowers 60 mg/dL
  await mealCase('normal case 220/110/45 g', '60', '', '220', '110', '45', /: 2\.6 U .*: 1\.8 U.*4 ยูนิต$/);
  await mealCase('0 g carbohydrate', '60', '', '220', '110', '0', /: 0\.0 U .*: 1\.8 U.*2 ยูนิต$/);
  await mealCase('glucose below target', '60', '', '90', '110', '0', /: 0\.0 U .*: 0 U.*0 ยูนิต$/);
  await mealCase('glucose 70', '60', '', '70', '110', '45', /≤ 70/);
  await mealCase('glucose 30 with a large meal', '60', '', '30', '110', '200', /≤ 70/);
  await mealCase('glucose 71', '60', '', '71', '110', '45', /3 ยูนิต$/);
  await mealCase('empty glucose', '60', '', '', '110', '45', /N\/A/);
  await mealCase('empty carbohydrate', '60', '', '220', '110', '', /N\/A/);
  await mealCase('negative carbohydrate', '60', '', '220', '110', '-20', /N\/A/);
  await mealCase('no weight and no TDD', '', '', '220', '110', '45', /N\/A/);
  await mealCase('TDD 0', '60', '0', '220', '110', '45', /N\/A/);
  await mealCase('negative TDD', '60', '-30', '220', '110', '45', /N\/A/);
  await mealCase('weight typed as 0.6 kg', '0.6', '', '220', '110', '45', /N\/A/);
  // A TDD of 1200 U (a typing slip) makes 500 / TDD round to 0 g per unit
  await mealCase('TDD typed as 1200', '60', '1200', '220', '110', '45', /./);

  await tab(1);
  for (const [w, expect] of [['60', /6\.0 - 12\.0/], ['', /N\/A - N\/A/], ['0', /N\/A - N\/A/], ['-60', /N\/A - N\/A/]]) {
    await type(weight, w);
    check(`Basal start, weight "${w}"`, expect.test(text(m)), text(m).match(/.{0,50}ยูนิต\/วัน/)?.[0]);
  }

  await tab(4);
  const egfr = [...m.querySelectorAll('input[type=number]')].pop();
  for (const [v, expect] of [['', /N\/A/], ['-5', /N\/A/], ['0', /50%/], ['9.9', /50%/], ['10', /75%/], ['50', /75%/], ['51', /100%/]]) {
    await type(egfr, v);
    const r = text(m).match(/(สัดส่วนขนาดยา:|Factor:).{0,40}/)?.[0];
    check(`Insulin in kidney disease, eGFR "${v}"`, !!r && expect.test(r), r);
  }
  await close();

  // ---- DKA / HHS ----
  await open('dka');
  const d = modal();
  const [wt, glu, na, k, cl, hco3] = [...d.querySelectorAll('input[type=number]')];
  const rate = /6\.0 (U|ยูนิต)/; // 0.1 U/kg/h at 60 kg
  for (const [v, hold] of [['1.5', true], ['3.29', true], ['', true], ['0', true], ['3.3', false], ['7', false]]) {
    await type(k, v);
    check(`DKA insulin rate, K "${v}"`, rate.test(text(d)) === !hold, hold ? 'a rate of 6.0 U/h' : 'no rate');
  }
  await type(k, '4.2'); await type(wt, '');
  check('DKA, empty weight', !rate.test(text(d)) && /N\/A/.test(text(d)), 'no N/A');
  await type(wt, '60');
  for (const [name, input, v] of [['glucose', glu, ''], ['glucose', glu, '0'], ['Na', na, ''], ['Cl', cl, ''], ['HCO3', hco3, '']]) {
    const old = input.value;
    await type(input, v);
    check(`DKA labs, ${name} "${v}"`, /N\/A/.test(text(d)), 'no N/A');
    await type(input, old);
  }
  await close();

  // ---- Inpatient starting dose ----
  await open('inpatient');
  const p = modal();
  const [ipWt, ipBg] = [...p.querySelectorAll('[data-ip-start] input[type=number]')];
  const older = $('[data-ip-start] input[type=checkbox]', p);
  const start = () => text($('[data-ip-start-result]', p));
  const ipCase = async (name, w, g, old, expect) => {
    await type(ipWt, w); await type(ipBg, g); await tick(older, old);
    check(`Inpatient start, ${name}`, expect.test(start()), start());
  };
  await ipCase('glucose 200', '60', '200', false, /0\.4 U\/kg\)24 U/);
  await ipCase('glucose 201', '60', '201', false, /0\.5 U\/kg\)30 U/);
  await ipCase('age 70 or more, glucose 300', '60', '300', true, /0\.3 U\/kg\)18 U/);
  await ipCase('empty weight', '', '220', false, /N\/A.*N\/A.*N\/A/);
  await ipCase('negative weight', '-60', '220', false, /N\/A.*N\/A.*N\/A/);
  await ipCase('empty glucose', '60', '', false, /N\/A/);
  await ipCase('glucose 40 (hypoglycaemia)', '60', '40', false, /N\/A/);
  await ipCase('glucose 139', '60', '139', false, /N\/A/);
  await ipCase('glucose 401', '60', '401', false, /N\/A/);
  const unit = $('[data-ip-day="1"] input[aria-label$="units"]:not([disabled])', p);
  await type(unit, '-5');
  check('Inpatient chart, -5 units typed', !/-5/.test(text($('[data-ip-tdd]', p))), text($('[data-ip-tdd]', p)));
  await close();

  // ---- Start wizard ----
  await open('start');
  const s = modal();
  const [a1c, fpg] = [...s.querySelectorAll('input[type=number]')];
  const symptoms = s.querySelector('input[type=checkbox]');
  const tier = () => [...s.querySelectorAll('[data-tier]')].findIndex(x => x.dataset.current === '1');
  for (const [a, f, sym, want] of [['7.9', '159', false, 0], ['8', '100', false, 1], ['7', '160', false, 1], ['9', '100', false, 2], ['7', '200', false, 2], ['10', '300', true, 3], ['12', '400', false, 2]]) {
    await type(a1c, a); await type(fpg, f); await tick(symptoms, sym);
    check(`Start wizard, A1C ${a} FPG ${f}${sym ? ' with symptoms' : ''}`, tier() === want, `tier ${tier() + 1}, expected ${want + 1}`);
  }
  await tick(symptoms, false); await type(a1c, ''); await type(fpg, '');
  const advice = text(s).match(/ยาที่แนะนำให้เริ่ม:.{0,120}/)?.[0];
  check('Start wizard, both A1C and FPG empty: no drug advice', !advice || /N\/A/.test(advice), advice);
  await close();

  return { count, fails };
}

async function main() {
  const exe = BROWSERS.find(p => p && fs.existsSync(p));
  if (!exe) throw new Error('No Edge or Chrome found.');
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'dmg-dose-'));
  const browser = spawn(exe, [
    '--headless=new', '--disable-gpu', ...(process.env.CHROME ? ['--no-sandbox'] : []), '--no-first-run',
    '--remote-debugging-port=0', '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
    `--user-data-dir=${profile}`, '--window-size=1280,1000', pathToFileURL(PAGE).href,
  ], { stdio: 'ignore' });

  try {
    let port, target;
    for (let i = 0; i < 100 && !port; i++) {
      await sleep(100);
      try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); } catch (e) {}
    }
    for (let i = 0; i < 50 && !target; i++) {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      target = list.find(t => t.type === 'page' && t.url.startsWith('file:'));
      if (!target) await sleep(100);
    }
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    await sleep(2000); // let React render

    const res = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('dose tests timed out')), 90000);
      ws.onmessage = (m) => { const msg = JSON.parse(m.data); if (msg.id === 1) { clearTimeout(timer); resolve(msg); } };
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: `(${inPage})()`, returnByValue: true, awaitPromise: true } }));
    });
    ws.close();
    const out = res.result && !res.result.exceptionDetails && res.result.result.value;
    if (!out) throw new Error(JSON.stringify(res.result?.exceptionDetails?.exception?.description || res));

    out.fails.forEach(f => console.log('FAIL  ' + f));
    console.log(`\n${out.count} dose checks, ${out.fails.length} failures`);
    process.exitCode = out.fails.length ? 1 : 0;
  } finally {
    browser.kill('SIGKILL');
    await sleep(500);
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

main().catch((e) => { console.error('Test error:', e.message); process.exit(1); });
