// Score tiers of the shared checks, hit at and just below each threshold.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadLogic } = require('./ats-harness');

const L = loadLogic();
const E = L.ATSEngine;
const words = (list, n) => list.slice(0, n).join(' ');
const VERBS = ['built', 'led', 'managed', 'created', 'designed', 'deployed', 'scaled', 'shipped'];
const TECH = ['llm', 'rag', 'mcp', 'rust', 'react', 'docker', 'aws', 'kafka'];

test('action verb tiers', () => {
  [[0, 0], [1, 2], [2, 2], [3, 5], [5, 7], [8, 10]].forEach(([n, score]) => {
    const r = E.checkActionVerbs(words(VERBS, n));
    assert.equal(r.score, score, `${n} verbs`);
    assert.equal(r.suggestions[0].type, n >= 5 ? 'good' : n >= 3 ? 'warning' : 'critical');
  });
});

test('quantified achievement tiers', () => {
  const sample = ['10%', '$5', '3x', '2 years', '40 users'];
  [[0, 0], [1, 4], [2, 8], [3, 11], [5, 15]].forEach(([n, score]) => {
    const r = E.checkQuantifiedAchievements(sample.slice(0, n));
    assert.equal(r.score, score, `${n} metrics`);
  });
});

test('skill count tiers and shapes', () => {
  const list = (n) => Array.from({ length: n }, (_, i) => `s${i}`);
  [[0, 0], [3, 3], [6, 5], [10, 8], [15, 10], [35, 10], [36, 8]].forEach(([n, score]) => {
    assert.equal(E.checkSkillsSection({ skills: list(n) }).score, score, `${n} skills`);
  });
  assert.equal(E.checkSkillsSection({ skills: { a: ['x'], b: 'p, q, ,', c: 5, d: undefined } }).count, 3);
  assert.equal(E.checkSkillsSection({ skills: 'a, b, c' }).count, 0);
  assert.equal(E.checkSkillsSection({}).count, 0);
});

test('2026 keyword tiers without a target JD', () => {
  L.AppState.targetJD = '';
  [[0, 0], [1, 3], [3, 5], [5, 7], [8, 10]].forEach(([n, score]) => {
    const r = E.checkKeywordDensity({ summary: words(TECH, n) });
    assert.equal(r.score, score, `${n} keywords`);
  });
});

test('a target JD with no usable keywords falls back to the 2026 list', () => {
  L.AppState.targetJD = '!!!!!!!!!!!!!!!!!!!!!!!!';
  assert.equal(E.analyzeJDMatch({}, L.AppState.targetJD).totalKeywords, 0);
  assert.equal(E.checkKeywordDensity({ summary: 'llm' }).score, 3);
  L.AppState.targetJD = '';
});

test('executive keyword density tiers', () => {
  const kw = L.EXEC_KEYWORDS;
  const score = (n) => L.ExecutiveATS.analyze({ summary: kw.slice(0, n).join(' ') })
    .categories.find((c) => c.name === 'Executive Keyword Density').score;
  assert.deepEqual([0, 9, 14, 21].map(score), [1, 4, 7, 10]);
});

test('flattening survives circular data and nothing', () => {
  const loop = {};
  loop.self = loop;
  assert.equal(E.flattenResumeText(loop), '');
  assert.equal(E.flattenResumeText(), '""');
  assert.equal(E.flattenResumeText({ A: 'B' }), '{"a":"b"}');
});

test('the builder ignores unknown types and blank bullet text', () => {
  assert.equal(L.ResumeBuilder.build('wizard', {}), '');
  assert.equal(L.ResumeBuilder.build('toString', {}), '');
  const html = L.ResumeBuilder.build('fresher', { experience: [{ role: 'r', responsibilities: '-  \n   \n*' }] });
  assert.doesNotMatch(html, /entry-bullets/);
  assert.match(L.ResumeBuilder.build('fresher', {}), /Your Name/);
});
