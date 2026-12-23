// Regression: engines and builders must reproduce the output of the original single-file implementation.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { loadLogic } = require('./ats-harness');
const golden = require('./fixtures/scoring-golden.json');

const logic = loadLogic();
const hash = (x) => createHash('sha256').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex').slice(0, 16);
const TYPES = ['internship', 'fresher', 'professional', 'executive'];
const engine = (type) => logic[type[0].toUpperCase() + type.slice(1) + 'ATS'];

test('every engine reproduces its golden report (score, grade and full report hash)', () => {
  golden.cases.forEach((c, i) => {
    logic.AppState.targetJD = c.jd;
    TYPES.forEach((type) => {
      const r = engine(type).analyze(c.data);
      const want = c.scores[type];
      assert.deepEqual([r.score, r.grade, hash(r)], [want.score, want.grade, want.hash], `${type} case ${i}`);
    });
  });
});

test('every resume layout reproduces its golden HTML', () => {
  golden.cases.forEach((c, i) => {
    TYPES.forEach((type) => assert.equal(hash(logic.ResumeBuilder.build(type, c.data)), c.html[type], `${type} case ${i}`));
  });
});

test('the shared checks and the JD matcher reproduce their golden results', () => {
  golden.cases.forEach((c, i) => {
    logic.AppState.targetJD = c.jd;
    Object.entries(c.checks).forEach(([name, want]) => assert.equal(hash(logic.ATSEngine[name](c.data)), want, `${name} ${i}`));
    assert.equal(hash(logic.ATSEngine.analyzeJDMatch(c.data, c.jd)), c.jdMatch, `jd match ${i}`);
  });
});

test('text checks accept strings, arrays and nothing at all', () => {
  golden.texts.forEach((t, i) => {
    Object.entries(t.out).forEach(([name, want]) => assert.equal(hash(logic.ATSEngine[name](t.arg)), want, `${name} ${i}`));
  });
});

test('grades and score colours change at every threshold', () => {
  golden.grades.forEach((g) => {
    assert.equal(hash(logic.ATSEngine.getGrade(g.score)), hash(g.grade));
    assert.equal(logic.ATSEngine.getScoreColor(g.score), g.color);
  });
});
