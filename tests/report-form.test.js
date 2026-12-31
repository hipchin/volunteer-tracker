// 奉仕報告フォームの自動テスト。実行: node --test
// js/app.js は画面と一体のため、report-form.js セクションだけを取り出して読み込む。
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const section = source.split('// ==== report-form.js ====')[1].split('// ==== app.js ====')[0];

function load(stored = {}) {
  const context = vm.createContext({
    URL,
    localStorage: { getItem: key => (key in stored ? stored[key] : null) },
    loadMap: key => JSON.parse(stored[key] || '{}')
  });
  vm.runInContext(section, context);
  return context;
}

const app = load();
const TEMPLATE = 'https://docs.google.com/forms/d/e/DUMMY/viewform?usp=pp_url&entry.1={month}&entry.2={name}&entry.3={role}&entry.4={group}&entry.5={main}&entry.6={lessons}&entry.7={memo}';
const PROFILE = { name: '見本 太郎', role: '開', group: '見本' };
const values = over => app.buildReportValues({ month: 11, mainMin: 42 * 60, lessons: 3, memo: '加算時間 5時間', profile: PROFILE, ...over });
const params = url => Object.fromEntries(new URL(url).searchParams);

test('GoogleフォームのURLだけを受け付ける', () => {
  assert.equal(app.checkReportFormUrl(' ' + TEMPLATE + ' ').url, TEMPLATE);
  for (const bad of ['', 'abc', 'javascript:alert(1)', 'http://docs.google.com/forms/d/e/X/viewform',
    'https://docs.google.com.example.com/forms/x', 'https://docs.google.com@example.com/forms/x',
    'https://user:pw@docs.google.com/forms/x', 'https://docs.google.com/document/d/x',
    'https://docs.google.com/forms/../document/d/x', 'https://docs.google.com/forms/' + 'x'.repeat(4000)]) {
    assert.ok(app.checkReportFormUrl(bad).error, bad.slice(0, 60));
  }
});

test('知らない目印が入ったリンクは保存前に断る', () => {
  assert.match(app.checkReportFormUrl(TEMPLATE + '&entry.8={typo}').error, /\{typo\}/);
});

test('数字と日本語がフォームの各項目に入る', () => {
  assert.deepEqual(params(app.fillReportFormUrl(TEMPLATE, values())), {
    usp: 'pp_url', 'entry.1': '11月', 'entry.2': '見本 太郎', 'entry.3': '開', 'entry.4': '見本',
    'entry.5': '42', 'entry.6': '3', 'entry.7': '加算時間 5時間'
  });
});

test('コピー時に目印が %7B %7D に変換されていても使える', () => {
  const encoded = TEMPLATE.replaceAll('{', '%7B').replaceAll('}', '%7D');
  assert.equal(app.fillReportFormUrl(encoded, values()), app.fillReportFormUrl(TEMPLATE, values()));
});

test('備考の記号や改行で、ほかの項目が書き換わらない', () => {
  const memo = 'A&entry.5=99#x+y %\n{main}';
  const result = params(app.fillReportFormUrl(TEMPLATE, values({ memo })));
  assert.equal(result['entry.7'], memo);
  assert.equal(result['entry.5'], '42');
});

test('時間は1時間未満を切り捨て、1〜120の範囲外は入れない', () => {
  const main = mainMin => values({ mainMin }).main;
  assert.deepEqual([0, 59, 60, 42 * 60 + 59, 7200, 7260].map(main), ['', '', '1', '42', '120', '']);
});

test('レッスン件数は0〜20だけを入れる', () => {
  assert.deepEqual([0, 20, 21, -1].map(lessons => values({ lessons }).lessons), ['0', '20', '', '']);
});

test('空の値の項目はリンクから外れる', () => {
  const result = params(app.fillReportFormUrl(TEMPLATE, values({ mainMin: 0, memo: ' ', profile: { name: '', role: '', group: '' } })));
  assert.deepEqual(result, { usp: 'pp_url', 'entry.1': '11月', 'entry.6': '3' });
});

test('伝道者は時間数と加算時間を自動で入れない', () => {
  assert.equal(values({ profile: { ...PROFILE, role: '伝' } }).main, '');
  assert.equal(app.defaultReportMemo(300, '伝'), '');
});

test('備考の初期値は加算時間。1時間未満なら空', () => {
  assert.equal(app.defaultReportMemo(5 * 60 + 30, '開'), '加算時間 5時間');
  assert.equal(app.defaultReportMemo(59, '開'), '');
});

test('目印のない普通のリンクも使え、備考欄は不要と判定する', () => {
  const plain = 'https://docs.google.com/forms/d/e/DUMMY/viewform';
  assert.equal(app.checkReportFormUrl(plain).url, plain);
  assert.equal(app.fillReportFormUrl(plain, values()), plain);
  assert.equal(app.reportFormUsesMemo(plain), false);
  assert.equal(app.reportFormUsesMemo(TEMPLATE), true);
});

test('自動入力できるリンクかどうかを、目印の有無で判定する', () => {
  const base = 'https://docs.google.com/forms/d/e/DUMMY/viewform';
  for (const plain of [base, base + '?usp=sf_link', base + '?usp=pp_url&entry.1=11']) {
    assert.equal(app.reportFormAutofills(plain), false, plain);
  }
  for (const template of [TEMPLATE, base + '?entry.1={month}', base + '?entry.1=%7Bmonth%7D']) {
    assert.equal(app.reportFormAutofills(template), true, template);
  }
});

test('報告済みの月だけ、開き直すまでフォームのボタンを隠す', () => {
  assert.equal(app.shouldCollapseReportForm('2026-11', false, null), false);
  assert.equal(app.shouldCollapseReportForm('2026-11', true, null), true);
  assert.equal(app.shouldCollapseReportForm('2026-11', true, '2026-11'), false);
  assert.equal(app.shouldCollapseReportForm('2026-11', true, '2026-10'), true);
});

test('未登録、または保存値が壊れている場合は未設定として扱う', () => {
  assert.equal(app.loadReportFormUrl(), '');
  assert.equal(load({ vt_report_form_url: 'javascript:alert(1)' }).loadReportFormUrl(), '');
  assert.deepEqual({ ...load({ vt_report_profile: '{"name":5}' }).loadReportProfile() }, { name: '', role: '', group: '' });
});
