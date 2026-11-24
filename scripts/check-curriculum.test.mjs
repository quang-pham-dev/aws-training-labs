import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const checker = resolve('scripts/check-curriculum.mjs');
// Real temporary repositories exercise the CLI boundary and filesystem checks.
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'curriculum-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const put = (path, text) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  };
  const manifest = JSON.parse(readFileSync(new URL('./curriculum-manifest.json', import.meta.url)));
  put('scripts/curriculum-manifest.json', JSON.stringify(manifest));
  put('README.md', '[Hub](docs/README.md)');
  let roadmap = '';
  for (const row of manifest.days) {
    if (row.day === 3 || row.day % 5 === 1) roadmap += `\n### [Week ${String(row.week).padStart(2, '0')}](../labs/${row.weekSlug}/README.md)\n`;
    roadmap += `- [ ] **[Day ${String(row.day).padStart(2, '0')}: ${row.title}](../${row.notesPath})** *(Planned)*\n`;
    put(`labs/${row.weekSlug}/README.md`, '[Hub](../../docs/README.md)');
    const next = row.nextDayTarget ? `[Next](${relativeTarget(row.notesPath, row.nextDayTarget)})` : '[Hub](../../../docs/README.md)';
    put(row.notesPath, `# Day ${String(row.day).padStart(2, '0')}: ${row.title}\n${next}`);
    put(row.htmlPath, `<title>${row.title.replaceAll('&', '&amp;')}</title><a href="day-${String(row.day).padStart(2, '0')}-notes.md">Notes</a><script>const KEY='aws-training-day-${row.day}';localStorage.setItem(KEY,'{}');</script>`);
  }
  put('docs/README.md', roadmap);
  const run = () => spawnSync(process.execPath, [checker, root], { encoding: 'utf8' });
  return { root, put, manifest, run };
}
function relativeTarget(from, to) {
  // Filesystem relative paths, also valid URL paths for these simple lesson names.
  return to.startsWith(dirname(from) + '/') ? to.slice(dirname(from).length + 1) : '../../../' + to;
}

test('complete curriculum passes with an optional repository root', t => {
  const { run } = fixture(t);
  const result = run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /0 errors/);
});
test('missing notes and quiz are reported with day and final paths', t => {
  const { root, manifest, run } = fixture(t);
  for (const path of [manifest.days[0].notesPath, manifest.days[0].htmlPath]) rmSync(join(root, path));
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Missing.*day-03-notes\.md/);
  assert.match(result.stdout, /Missing.*day-03\.html/);
});
test('rejects a duplicate day placed in another week', t => {
  const { put, run } = fixture(t);
  put('labs/week-02-networking/day-03/day-03-notes.md', '# Wrong duplicate');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Misplaced|Duplicate/);
});
test('rejects wrong lesson titles and missing next-day navigation', t => {
  const { put, manifest, run } = fixture(t);
  put(manifest.days[0].notesPath, '# Wrong title');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Title/);
  assert.match(result.stdout, /Next-day/);
});
test('rejects roadmap title or week drift', t => {
  const { root, put, run } = fixture(t);
  put('docs/README.md', readFileSync(join(root, 'docs/README.md'), 'utf8').replace('IAM Fundamentals:', 'Wrong:'));
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Roadmap/);
});
test('checks Markdown references and HTML href/src, ignores code and external URLs', t => {
  const { put, run } = fixture(t);
  put('README.md', '[Broken][lesson]\n[lesson]: missing.md\n![Image](missing.png)\n<a href="missing.html">Missing</a>\n<img src="absent.svg">\n```md\n[Example](not-real.md)\n```\n[Web](https://example.com/docs)');
  const result = run();
  assert.equal(result.status, 1);
  for (const target of ['missing.md', 'missing.png', 'missing.html', 'absent.svg']) assert.ok(result.stdout.includes(target), result.stdout);
  assert.ok(!result.stdout.includes('not-real.md'), result.stdout);
});
test('rejects colliding quiz storage keys', t => {
  const { put, manifest, run } = fixture(t);
  put(manifest.days[1].htmlPath, `<h1>${manifest.days[1].title}</h1><script>localStorage.setItem('aws-training-day-3','{}')</script>`);
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Storage key collision/);
});
test('rejects unexpected architecture artifacts but permits existing Day 01 references', t => {
  const { put, run } = fixture(t);
  put('docs/architecture/day01/erp-multi-az.drawio.svg', '<svg/>');
  assert.equal(run().status, 0);
  put('labs/week-02-networking/vpc.drawio', '<diagram/>');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Unexpected architecture diagram/);
});
test('rejects malformed or incomplete manifests clearly', t => {
  const { put, run } = fixture(t);
  put('scripts/curriculum-manifest.json', '{"days":[]}');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout + result.stderr, /Manifest/);
});
test('rejects added inline architecture diagrams in lessons', t => {
  const { root, put, manifest, run } = fixture(t);
  const path = manifest.days[0].notesPath;
  put(path, readFileSync(join(root, path), 'utf8') + '\n```mermaid\nflowchart LR\n A-->B\n```\n');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Unexpected architecture diagram/);
});
test('rejects a roadmap quiz link that points at another existing day', t => {
  const { root, put, manifest, run } = fixture(t);
  const path = 'docs/README.md';
  put(path, readFileSync(join(root, path), 'utf8') + `\n[Day 03 quiz](../${manifest.days[1].htmlPath})\n`);
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Lesson link day mismatch/);
});
test('rejects wrong HTML titles and quizzes without persistent progress', t => {
  const { put, manifest, run } = fixture(t);
  put(manifest.days[0].htmlPath, '<title>Wrong topic</title>');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Title mismatch/);
  assert.match(result.stdout, /Missing static localStorage/);
});
test('manifest cannot move a day to another week or break the cross-week next link', t => {
  const { put, manifest, run } = fixture(t);
  manifest.days[2].nextDayTarget = 'labs/week-01-fundamentals/day-06/day-06-notes.md';
  manifest.days[3].weekSlug = 'week-01-fundamentals';
  put('scripts/curriculum-manifest.json', JSON.stringify(manifest));
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Manifest Day 05 nextDayTarget/);
  assert.match(result.stdout, /Manifest Day 06 weekSlug/);
});
test('rejects a filename-labelled quiz link targeting another existing day', t => {
  const { root, put, manifest, run } = fixture(t);
  const path = 'docs/README.md';
  put(path, readFileSync(join(root, path), 'utf8') + `\n  - Interactive Exercise: [day-03.html](../${manifest.days[1].htmlPath})\n`);
  const result = run();
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /Lesson link day mismatch.*day-03\.html/);
});
for (const [variant, argument, declaration] of [
  ['literal expressions', day => `'day${day}'.slice(0,0)+'shared'`, () => ''],
  ['constant expressions', () => "KEY.slice(0,0)+'shared'", day => `const KEY='day${day}';`],
  ['expression initializers', () => 'KEY', day => `const KEY='day${day}'.slice(0,0)+'shared';`],
]) {
  test(`rejects storage ${variant} instead of treating their prefixes as static keys`, t => {
    const { put, manifest, run } = fixture(t);
    for (const row of manifest.days.slice(0, 2)) {
      put(row.htmlPath, `<title>${row.title}</title><script>${declaration(row.day)}localStorage.setItem(${argument(row.day)},'{}');</script>`);
    }
    const result = run();
    assert.equal(result.status, 1, result.stdout + result.stderr);
    for (const row of manifest.days.slice(0, 2)) {
      assert.ok(result.stdout.includes(`Storage key must be a static literal or constant: ${row.htmlPath}`), result.stdout);
    }
  });
}
test('accepts directly declared string constants without semicolons', t => {
  const { put, manifest, run } = fixture(t);
  for (const row of manifest.days.slice(0, 2)) {
    put(row.htmlPath, `<title>${row.title}</title><script>const KEY = 'day${row.day}'\nlocalStorage.setItem(KEY, '{}');</script>`);
  }
  const result = run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /0 errors/);
});
for (const continuation of [".slice(0,0)+'shared'", "+'shared'", "['slice'](0,0)+'shared'"]) {
  test(`rejects a multiline storage initializer continuing with ${continuation}`, t => {
    const { put, manifest, run } = fixture(t);
    const row = manifest.days[0];
    put(row.htmlPath, `<title>${row.title}</title><script>const KEY = 'day3'\n${continuation};\nlocalStorage.setItem(KEY, '{}');</script>`);
    const result = run();
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(result.stdout, /Storage key must be a static literal or constant/);
  });
}
