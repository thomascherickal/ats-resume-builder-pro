// Debounced typing and the target JD box.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./ats-harness');

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test('typing is debounced and then saves, scores and previews the pane', async () => {
  const { window: win } = await createApp();
  const name = win.document.getElementById('int-name');
  name.value = 'Typed';
  name.dispatchEvent(new win.Event('input', { bubbles: true }));
  name.dispatchEvent(new win.Event('input', { bubbles: true }));
  assert.equal(win.localStorage.getItem('ats_resume_v1_internship'), null);
  await wait(320);
  assert.equal(JSON.parse(win.localStorage.getItem('ats_resume_v1_internship')).data.name, 'Typed');
  assert.match(win.document.getElementById('resume-preview-container').textContent, /Typed/);
});

test('a changed JD is stored and re-scored, and a missing box counts as empty', async () => {
  const { window: win } = await createApp();
  const jd = win.document.getElementById('target-jd-input');
  jd.value = 'react typescript '.repeat(4);
  jd.dispatchEvent(new win.Event('input', { bubbles: true }));
  assert.equal(win.AppState.targetJD, jd.value);
  await wait(300);
  assert.match(win.document.getElementById('jd-match-badge').textContent, /Match/);
  jd.remove();
  win.onJDChange();
  assert.equal(win.AppState.targetJD, '');
});
