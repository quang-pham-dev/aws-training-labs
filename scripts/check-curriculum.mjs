#!/usr/bin/env node
// Static curriculum checks only: no network access, dependencies, or AWS calls.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultRoot = fileURLToPath(new URL('../', import.meta.url));
const root = resolve(process.argv[2] || defaultRoot);
const errors = [];
const fail = message => errors.push(message);
const read = path => readFileSync(resolve(root, path), 'utf8');
const isFile = path => existsSync(resolve(root, path)) && statSync(resolve(root, path)).isFile();
const slugs = ['fundamentals', 'networking', 's3', 'lambda', 'database', 'messaging', 'observability', 'containers', 'iac', 'capstone'];
const pad = day => String(day).padStart(2, '0');
const weekSlug = week => `week-${pad(week)}-${slugs[week - 1]}`;
const canonical = day => {
  const week = Math.ceil(day / 5);
  const dayFolder = `day-${pad(day)}`;
  const base = `labs/${weekSlug(week)}/${dayFolder}/${dayFolder}`;
  return { week, weekSlug: weekSlug(week), dayFolder, notesPath: `${base}-notes.md`, htmlPath: `${base}.html` };
};
const posix = path => path.split(sep).join('/');
const ignored = new Set(['.git', '.superpowers', '.agents', '.codex', '.aws', 'node_modules', 'dist', 'build', 'coverage', 'cdk.out', '.terraform']);
function walk(directory = '') {
  return readdirSync(resolve(root, directory), { withFileTypes: true }).flatMap(entry => {
    const path = directory ? `${directory}/${entry.name}` : entry.name;
    if (ignored.has(entry.name) || path === 'docs/superpowers' || entry.isSymbolicLink()) return [];
    return entry.isDirectory() ? walk(path) : [path];
  });
}
function decode(text) {
  return text.replace(/&(?:amp|lt|gt|quot|apos|#39|#\d+|#x[\da-f]+);/gi, entity => {
    const named = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&#39;': "'" };
    if (named[entity]) return named[entity];
    const number = entity.slice(2, -1);
    const code = number[0].toLowerCase() === 'x' ? parseInt(number.slice(1), 16) : Number(number);
    return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}
const plain = text => decode(text.replace(/<[^>]*>/g, '').replace(/[*`]/g, '')).replace(/\s+/g, ' ').trim();
function withoutExamples(text) {
  // Remove fenced examples and inline code before treating Markdown as navigation.
  return text.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1\s*$/gm, '')
    .replace(/`+[^`\n]*`+/g, '').replace(/<!--[\s\S]*?-->/g, '');
}
function links(text, markdown) {
  const body = markdown ? withoutExamples(text) : text.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const targets = [];
  for (const match of body.matchAll(/\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) targets.push(match[1] ?? match[2]);
  if (markdown) {
    for (const match of body.matchAll(/!?\[[^\]\n]*\]\(\s*(<[^>]+>|[^\s)]+)(?:\s+['"][^\n]*?['"])?\s*\)/g)) targets.push(match[1].replace(/^<|>$/g, ''));
    const references = new Map();
    for (const match of body.matchAll(/^ {0,3}\[([^\]]+)\]:\s*(<[^>]+>|\S+)/gm)) references.set(match[1].toLowerCase(), match[2].replace(/^<|>$/g, ''));
    for (const match of body.matchAll(/!?\[([^\]\n]+)\](?:\[([^\]\n]*)\])?(?![\[(])/g)) {
      const label = (match[2] || match[1]).toLowerCase();
      if (references.has(label)) targets.push(references.get(label));
      else if (match[2] !== undefined) fail(`Undefined Markdown reference: ${label}`);
    }
  }
  return [...new Set(targets.map(decode))];
}
function localTarget(source, target) {
  if (!target || target.startsWith('#') || target.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(target)) return null;
  try {
    const path = decodeURIComponent(target.split(/[?#]/)[0]);
    return posix(relative(root, resolve(target.startsWith('/') ? root : dirname(resolve(root, source)), path.replace(/^\//, ''))));
  } catch {
    fail(`Invalid local URL in ${source}: ${target}`);
    return null;
  }
}
function check() {
  let manifest;
  try { manifest = JSON.parse(read('scripts/curriculum-manifest.json')); }
  catch (error) { fail(`Manifest unreadable: ${error.message}`); return; }
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.days) || manifest.days.length !== 48) {
    fail('Manifest must have schemaVersion 1 and exactly 48 days (03–50).');
    return;
  }
  const days = manifest.days;
  for (let index = 0; index < 48; index++) {
    const row = days[index];
    const day = index + 3;
    if (!row || row.day !== day || typeof row.title !== 'string' || !row.title.trim()) {
      fail(`Manifest invalid entry for Day ${pad(day)}`); continue;
    }
    for (const [key, value] of Object.entries(canonical(day))) {
      if (row[key] !== value) fail(`Manifest Day ${pad(day)} ${key}: expected ${value}`);
    }
    const expectedNext = day < 50 ? canonical(day + 1).notesPath : null;
    if (row.nextDayTarget !== expectedNext) fail(`Manifest Day ${pad(day)} nextDayTarget: expected ${expectedNext}`);
  }
  // Do not consume malformed paths or entries after reporting schema/alignment errors.
  if (errors.length) return;
  const files = walk();
  const fileSet = new Set(files);
  const roadmap = isFile('docs/README.md') ? read('docs/README.md') : '';
  let roadmapWeek = 0;
  const seenRoadmap = new Map();
  for (const line of roadmap.split('\n')) {
    const heading = line.match(/^### .*Week (\d+)/);
    if (heading) roadmapWeek = Number(heading[1]);
    const match = line.match(/^- \[[ xX]\].*?Day (\d+): (.*)/);
    if (!match || Number(match[1]) < 3) continue;
    const day = Number(match[1]);
    const row = days.find(row => row.day === day);
    const title = plain(match[2].replace(/\]\([^)]*\)/g, '').replace(/\s*\*?\(Planned\)\*?\s*$/, ''));
    seenRoadmap.set(day, (seenRoadmap.get(day) || 0) + 1);
    if (!row || row.title !== title || row.week !== roadmapWeek) fail(`Roadmap title/week mismatch: Day ${pad(day)} (${title})`);
    if (row && !links(line, true).some(target => localTarget('docs/README.md', target) === row.notesPath)) fail(`Roadmap notes link mismatch: Day ${pad(day)}`);
  }
  for (const row of days) {
    if (seenRoadmap.get(row.day) !== 1) fail(`Roadmap must list Day ${pad(row.day)} exactly once`);
    for (const path of [row.notesPath, row.htmlPath]) {
      if (!fileSet.has(path)) { fail(`Missing Day ${pad(row.day)} file: ${path}`); continue; }
      const text = read(path);
      const headings = path.endsWith('.md') ? [...text.matchAll(/^#{1,2}\s+(.+)$/gm)].map(m => plain(m[1]))
        : [...text.matchAll(/<(?:title|h1)\b[^>]*>([\s\S]*?)<\/(?:title|h1)>/gi)].map(m => plain(m[1]));
      if (!headings.some(title => title === row.title || title.endsWith(`: ${row.title}`) || title.endsWith(` — ${row.title}`))) fail(`Title mismatch: ${path} (expected ${row.title})`);
      if (path === row.notesPath && row.nextDayTarget && !links(text, true).some(target => localTarget(path, target) === row.nextDayTarget)) fail(`Next-day link mismatch: ${path} → ${row.nextDayTarget}`);
    }
  }
  const expected = new Set(days.flatMap(row => [row.notesPath, row.htmlPath]));
  const dayFiles = new Map();
  for (const path of files) {
    const match = path.match(/(?:^|\/)day-(\d+)(-notes\.md|\.html)$/);
    if (!match) continue;
    const day = Number(match[1]);
    const key = `${day}${match[2]}`;
    dayFiles.set(key, (dayFiles.get(key) || 0) + 1);
    const correct = day >= 1 && day <= 50 && (day < 3 ? Object.values(canonical(day)).includes(path) : expected.has(path));
    if (!correct) fail(`Misplaced lesson file: ${path}`);
    if (dayFiles.get(key) > 1) fail(`Duplicate Day ${pad(day)} lesson: ${path}`);
  }
  const storageOwners = new Map();
  // Preserve the pre-curriculum teaching examples and hub learning-loop graphic.
  const existingInlineDiagrams = new Map([
    ['docs/README.md', 1],
    ['labs/week-01-fundamentals/day-01/day-01-notes.md', 4],
    ['labs/week-01-fundamentals/day-01/day-01.html', 2],
  ]);
  for (const path of files.filter(path => /\.(md|html)$/i.test(path))) {
    const text = read(path);
    const inlineDiagrams = [...text.matchAll(/(?:^\s*(?:`{3,}|~{3,})\s*(?:mermaid|plantuml)\b|<(?:svg|mxfile)\b)/gim)].length;
    if (inlineDiagrams > (existingInlineDiagrams.get(path) || 0)) fail(`Unexpected architecture diagram embedded in ${path} (learner-owned)`);
    const navigation = path.endsWith('.md') ? withoutExamples(text) : text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const labelledLinks = [
      ...[...navigation.matchAll(/\[([^\]\n]+)\]\(([^\s)]+)\)/g)].map(m => [m[1], m[2]]),
      ...[...navigation.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m => [plain(m[2]), m[1]]),
    ];
    for (const [label, target] of labelledLinks) {
      const day = label.match(/\bday(?:\s+|-)(\d+)\b/i);
      const destination = localTarget(path, target);
      const targetDay = destination?.match(/\/day-(\d+)(?:-notes\.md|\.html)$/);
      if (day && targetDay && Number(day[1]) !== Number(targetDay[1])) fail(`Lesson link day mismatch: ${path} → ${label} (${target})`);
    }
    for (const target of links(text, path.endsWith('.md'))) {
      const destination = localTarget(path, target);
      if (destination !== null && (destination.startsWith('../') || !existsSync(resolve(root, destination)))) fail(`Broken local link: ${path} → ${target}`);
    }
    if (!/\/day-\d+\.html$/.test(path)) continue;
    // A newline may end a declaration, but not before a continuing expression.
    const constants = new Map([...text.matchAll(/\b(?:const|let|var)\s+(\w+)\s*=\s*(['"`])([^'"`\\\n]+)\2(?=\s*[,;]|[^\S\r\n]*[\r\n](?!\s*(?:[.(\[`+\-*/%<>=!&|^?:]|in\b|instanceof\b)))/g)].map(m => [m[1], m[3]]));
    const keys = new Set();
    for (const call of text.matchAll(/localStorage\s*\.\s*(?:getItem|setItem|removeItem)\s*\(\s*/g)) {
      // Accept the entire first argument, never just a literal/identifier prefix.
      const argument = text.slice(call.index + call[0].length).match(/^(?:(["'`])([^"'`\\\n]+)\1|([\w$]+))\s*(?=[,)])/);
      const key = argument && (argument[2] ?? constants.get(argument[3]));
      if (!key || key.includes('${')) fail(`Storage key must be a static literal or constant: ${path}`);
      else keys.add(key);
    }
    if (!keys.size) fail(`Missing static localStorage progress key: ${path}`);
    for (const key of keys) {
      if (storageOwners.has(key) && storageOwners.get(key) !== path) fail(`Storage key collision: ${key} in ${storageOwners.get(key)} and ${path}`);
      storageOwners.set(key, path);
    }
  }
  const allowedDiagrams = new Set(['docs/architecture/day01/erp-multi-az.drawio', 'docs/architecture/day01/erp-multi-az.drawio.svg']);
  for (const path of files) {
    if ((/\.(drawio|svg|mmd|mermaid|puml|plantuml)$/i.test(path) || /^docs\/architecture\/.*\.(png|jpe?g|webp|pdf)$/i.test(path)) && !allowedDiagrams.has(path)) fail(`Unexpected architecture diagram: ${path} (learner-owned; only existing Day 01 references are allowed)`);
  }
}
try { check(); } catch (error) { fail(`Checker could not complete: ${error.message}`); }
for (const error of errors) console.log(`ERROR ${error}`);
console.log(`Curriculum check: ${errors.length} errors (Day 03–50; static local evidence only).`);
process.exitCode = errors.length ? 1 : 0;
