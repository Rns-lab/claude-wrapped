// Runs the page script against a stub DOM: every chapter and the share card must render, in both languages.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const tpl = fs.readFileSync(new URL('../assets/template.html', import.meta.url), 'utf8');
const script = tpl.match(/<script>([\s\S]*)<\/script>/)[1];

function boot(data) {
  const drawn = [];
  const el = () => ({ querySelectorAll: () => [], innerHTML: '', textContent: '', dataset: {}, children: [], classList: { toggle() {} }, addEventListener() {} });
  const els = {};
  const ctx = {
    location: { hash: '' }, window: {}, console, addEventListener() {}, scrollTo() {}, setInterval, clearInterval,
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    MutationObserver: class { observe() {} },
    getComputedStyle: () => ({ getPropertyValue: () => '#000' }),
    document: { documentElement: { dataset: {} }, getElementById: id => (els[id] ||= el()), querySelectorAll: () => [] },
  };
  vm.createContext(ctx);
  vm.runInContext(script.replace('/*__WRAPPED_DATA__*/null', () => JSON.stringify(data)) + `
;globalThis.api = { render: lang => { it = lang === 'it'; return live.map(s => s()).join(''); }, card: () => drawCard({ getContext: () => new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 10 }) : k === 'fillText' ? s => drawn(s) : k in o ? o[k] : () => {}, set: (o, k, v) => (o[k] = v, true) }) }) };`, Object.assign(ctx, { drawn: s => drawn.push(s) }));
  return { api: ctx.api, drawn };
}

for (const lang of ['en', 'it']) {
  test(`demo page renders every chapter (${lang})`, () => {
    const { api, drawn } = boot(null);
    const html = api.render(lang);
    assert.ok(!/undefined|NaN|\[object/.test(html), html.match(/.{80}(undefined|NaN|\[object).{40}/)?.[0]);
    api.card();
    assert.ok(drawn.length > 10);
    assert.ok(!drawn.some(s => /undefined|NaN/.test(s)));
  });
}

if (process.env.WRAPPED_JSON) {
  test('real data renders', () => {
    const { api, drawn } = boot(JSON.parse(fs.readFileSync(process.env.WRAPPED_JSON, 'utf8')));
    const html = api.render('it');
    assert.ok(!/undefined|NaN|\[object/.test(html), html.match(/.{80}(undefined|NaN|\[object).{40}/)?.[0]);
    api.card();
    console.log(html.replace(/<div class="(cals|px|cols)[\s\S]*?<\/div>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 5000));
    console.log(drawn.join(' | '));
  });
}
