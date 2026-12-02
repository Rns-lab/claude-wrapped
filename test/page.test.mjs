// Runs the page script against a stub canvas: every scene must draw at any moment, in both languages,
// without a NaN coordinate or an "undefined" string. WRAPPED_JSON=<file> also checks your own data.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const tpl = fs.readFileSync(new URL('../assets/template.html', import.meta.url), 'utf8');
const script = tpl.match(/<script>([\s\S]*)<\/script>/)[1];

function boot(data) {
  const bad = [], strings = [];
  const gradient = { addColorStop() {} };
  const context = () => new Proxy({}, {
    get: (o, k) => k in o ? o[k] : k === 'measureText' ? s => ({ width: String(s).length * 20 })
      : k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
      : String(k).includes('Gradient') ? () => gradient
      : (...a) => {
        if (a.some(v => typeof v === 'number' && !Number.isFinite(v))) bad.push(`${String(k)}(${a})`);
        if (k === 'fillText') { strings.push(a[0]); if (/undefined|NaN|\[object|null/.test(a[0])) bad.push(a[0]); }
      },
    set: (o, k, v) => (o[k] = v, true),
  });
  const element = () => ({ width: 0, height: 0, getContext: context, append() {}, setAttribute() {}, replaceChildren() {}, dataset: {} });
  const sandbox = {
    location: { hash: '' }, window: {}, addEventListener() {}, requestAnimationFrame() {}, setTimeout, setInterval, clearInterval,
    matchMedia: () => ({ matches: true }),
    document: { documentElement: {}, getElementById: element, createElement: element },
  };
  vm.createContext(sandbox);
  vm.runInContext(script.replace('/*__WRAPPED_DATA__*/null', () => JSON.stringify(data)) +
    ';globalThis.api = { run(lang) { it = lang === "it"; SC = scenes(); TOTAL = SC.reduce((a, s) => a + s.dur, 0); const c = screen.getContext("2d"); for (let t = 0; t < TOTAL; t += 0.07) frame(c, t); SC.forEach((_, i) => still(c, i)); return SC.length; } };', sandbox);
  return { api: sandbox.api, bad, strings };
}

const check = (data, lang) => {
  const { api, bad, strings } = boot(data);
  const n = api.run(lang);
  assert.deepEqual(bad.slice(0, 5), []);
  assert.ok(strings.length > 100);
  return n;
};

for (const lang of ['en', 'it']) test(`demo: all ten scenes draw (${lang})`, () => assert.equal(check(null, lang), 10));

test('an almost empty year still draws', () => {
  check({ lang: 'en', year: 2026, name: 'A', totals: { sessions: 1, prompts: 1, activeHours: 0, activeDays: 1, longestStreak: 1, tokens: 0, toolCalls: 0 }, models: [], skills: [], slash: [], useCases: [], clock: { hours: new Array(24).fill(0), peakHour: 0 }, heat: { '2026-03-01': 0 }, personality: { key: 'lark', code: 'RSLQ' } }, 'en');
});

if (process.env.WRAPPED_JSON) test('your data draws', () => check(JSON.parse(fs.readFileSync(process.env.WRAPPED_JSON, 'utf8')), 'it'));
