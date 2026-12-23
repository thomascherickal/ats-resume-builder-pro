// The ATS score panel and the JD match badge.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./ats-harness');

const report = (over = {}) => ({
  score: 72, grade: 'Well Optimized', suggestions: [], expertTips: [], goodItems: [],
  categories: [{ name: 'Skills', score: 5, max: 10, suggestions: [{ type: 'warning', text: 'Add skills', points: 5 }] }],
  ...over,
});
const panel = (win) => win.document.getElementById('ats-score-container');

test('no report shows the empty state', async () => {
  const { window: win } = await createApp();
  win.renderATS(null);
  assert.match(panel(win).textContent, /Start filling in your resume/);
  win.document.getElementById('ats-score-container').remove();
  win.renderATS(report());
});

test('a perfect score shows the full-marks banner and every category as complete', async () => {
  const { window: win } = await createApp();
  win.renderATS(report({ score: 100, categories: [{ name: 'All', score: 10, max: 10 }, { name: 'Zero', score: 0, max: 0 }] }));
  assert.match(panel(win).textContent, /Perfect 100% ATS Score/);
  assert.equal(panel(win).querySelectorAll('.breakdown-perfect').length, 1);
});

test('categories below full marks list their fixes, with singular and plural points', async () => {
  const { window: win } = await createApp();
  win.renderATS(report({ score: 90, categories: [
    { name: 'One', score: 9, max: 10, suggestions: [{ type: 'critical', text: 'Fix it', points: 1 }, { type: 'good', text: 'ok' }, null] },
    { name: 'Two', score: 2, max: 10, suggestions: [{ type: 'info', text: 'No points' }] },
    { name: 'Three', score: 6, max: 10 },
  ] }));
  const text = panel(win).textContent;
  assert.match(text, /1 pt short of 10\/10/);
  assert.match(text, /8 pts short/);
  assert.match(text, /Fix it \(\+1 pts\)/);
  assert.match(text, /earn the remaining 4 pts/);
  assert.match(text, /3 categories are below 100%/);
  win.renderATS(report({ categories: [{ name: 'Solo', score: 1, max: 2 }] }));
  assert.match(panel(win).textContent, /1 category is below 100%: Solo \(1\/2\)/);
  win.renderATS(report({ score: 99, categories: undefined, suggestions: undefined }));
  assert.match(panel(win).textContent, /0 categories are below 100%/);
});

test('suggestions render with their icon, title and points per type', async () => {
  const { window: win } = await createApp();
  const s = (type, points) => ({ type, text: `${type} text`, points });
  win.renderATS(report({
    suggestions: [s('critical', 4), s('warning'), s('info', 1), s('other')],
    expertTips: [s('good', 2)], goodItems: [s('good'), s('good'), s('good'), s('good')], score: 0,
  }));
  const text = panel(win).textContent;
  ['Critical Fix', 'Improvement', 'Tip', 'Great!', '+4pts', '+2pts'].forEach((t) => assert.ok(text.includes(t), t));
  assert.equal(panel(win).querySelectorAll('.suggestion-item.critical').length, 1);
  assert.equal(panel(win).querySelectorAll('.suggestion-title').length, 8);
  assert.equal([...panel(win).querySelectorAll('.suggestion-title')].filter((e) => e.textContent === 'Strength').length, 3);
  win.renderATS(report({ goodItems: undefined, suggestions: undefined, expertTips: undefined }));
  assert.doesNotMatch(panel(win).textContent, /Optimization Suggestions/);
});

test('the JD badge reports every state of the target description', async () => {
  const { window: win } = await createApp();
  const badge = () => win.document.getElementById('jd-match-badge');
  const details = () => win.document.getElementById('jd-match-details');
  win.AppState.targetJD = 'short';
  win.renderJDMatch({});
  assert.equal(badge().textContent, 'Paste JD');
  win.AppState.targetJD = 'the and of to in on at a is it we';
  win.renderJDMatch(undefined);
  assert.equal(badge().textContent, 'No keywords');
  assert.equal(details().innerHTML, '');
  win.AppState.targetJD = 'python kubernetes terraform golang elixir haskell';
  win.renderJDMatch({ skills: 'python kubernetes terraform golang elixir haskell' });
  assert.equal(badge().textContent, '100% Match');
  assert.equal(badge().style.color, 'rgb(0, 229, 160)');
  win.renderJDMatch({ skills: 'python kubernetes terraform' });
  assert.equal(badge().style.color, 'rgb(255, 176, 32)');
  assert.match(details().innerHTML, /jd-chip missing/);
  win.renderJDMatch({});
  assert.equal(badge().style.color, 'rgb(255, 69, 96)');
  ['jd-match-badge', 'jd-match-details'].forEach((id) => win.document.getElementById(id).remove());
  win.renderJDMatch({});
});

test('the preview needs its container and the dispatcher knows only the four types', async () => {
  const { window: win } = await createApp();
  assert.equal(win.runATS('wizard', {}), null);
  assert.equal(win.runATS('toString', {}), null);
  assert.ok(win.runATS('executive', {}).score >= 0);
  win.updatePreview('');
  assert.match(win.document.getElementById('resume-preview-container').textContent, /Resume Preview/);
  win.document.getElementById('resume-preview-container').remove();
  win.updatePreview('<div class="resume-doc x">long enough html</div>');
});
