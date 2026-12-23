// Restoring saved panes at start-up and flushing them when the page goes away.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./ats-harness');

const P = 'ats_resume_v1_';
const pane = (name, wrapped = true) => JSON.stringify(wrapped ? { type: 'x', data: { name } } : { name });
const toast = (win) => (win.document.querySelector('.toast') || {}).textContent;
const cards = (win, id) => win.document.getElementById(id).querySelectorAll('.entry-card').length;

test('saved meta chooses the tab, preview pane and target JD', async () => {
  const meta = JSON.stringify({ activeType: 'executive', activePreviewTab: 'ats', targetJD: 'rust '.repeat(6) });
  const { window: win } = await createApp({ [P + 'meta']: meta });
  assert.equal(win.AppState.activeType, 'executive');
  assert.equal(win.document.getElementById('ats-pane').style.display, 'block');
  assert.equal(win.document.getElementById('target-jd-input').value, 'rust '.repeat(6));
});

test('meta with an unknown tab, an unknown pane and no JD keeps the defaults', async () => {
  const meta = JSON.stringify({ activeType: 'wizard', activePreviewTab: 'other' });
  const { window: win } = await createApp({ [P + 'meta']: meta });
  assert.deepEqual([win.AppState.activeType, win.AppState.activePreviewTab], ['internship', 'preview']);
  assert.equal(win.AppState.targetJD, '');
});

test('panes restore with or without the data wrapper and the toast counts them', async () => {
  const one = await createApp({ [P + 'fresher']: pane('Wrapped') });
  assert.equal(one.window.document.getElementById('fre-name').value, 'Wrapped');
  assert.match(toast(one.window), /Restored saved data for 1 pane$/);
  const two = await createApp({ [P + 'fresher']: pane('Bare', false), [P + 'executive']: pane('Boss') });
  assert.equal(two.window.document.getElementById('fre-name').value, 'Bare');
  assert.match(toast(two.window), /for 2 panes/);
  assert.equal(cards(two.window, 'int-projects-container'), 1);
});

test('empty or null panes are seeded with blank cards instead', async () => {
  const { window: win } = await createApp({ [P + 'fresher']: 'null', [P + 'executive']: '{"data":{"name":" "}}' });
  assert.equal(cards(win, 'fre-projects-container'), 1);
  assert.equal(cards(win, 'exe-experience-container'), 1);
  assert.equal(win.document.querySelector('.toast'), null);
  assert.match(win.document.getElementById('ats-score-container').textContent, /ATS Score/);
});

test('a corrupt saved pane falls back to blank cards in every pane', async () => {
  const { window: win } = await createApp({ [P + 'professional']: '{broken' });
  ['int', 'fre', 'pro', 'exe'].forEach((p) => assert.ok(cards(win, `${p}-experience-container`) >= 1));
  assert.equal(win.document.getElementById('pro-name').value, '');
});

test('the page flushes every pane when it unloads or hides', async () => {
  const { window: win } = await createApp();
  const { document } = win;
  const saved = () => JSON.parse(win.localStorage.getItem(P + 'internship') || 'null');
  document.getElementById('int-name').value = 'Flushed';
  document.getElementById('target-jd-input').value = 'jd text';
  win.dispatchEvent(new win.Event('pagehide'));
  assert.equal(saved().data.name, 'Flushed');
  assert.equal(win.AppState.targetJD, 'jd text');
  document.getElementById('int-name').value = 'Again';
  Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
  document.dispatchEvent(new win.Event('visibilitychange'));
  assert.equal(saved().data.name, 'Flushed');
  Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
  document.dispatchEvent(new win.Event('visibilitychange'));
  assert.equal(saved().data.name, 'Again');
});

test('flushing clears a pending debounce and tolerates a missing JD box', async () => {
  const { window: win } = await createApp();
  win.document.getElementById('int-name').value = 'Pending';
  win.onFormChange('internship');
  assert.ok(win.AppState.debounce.internship);
  win.document.getElementById('target-jd-input').remove();
  win.dispatchEvent(new win.Event('beforeunload'));
  assert.equal(win.AppState.debounce.internship, undefined);
  assert.equal(JSON.parse(win.localStorage.getItem(P + 'internship')).data.name, 'Pending');
});

test('storage that throws never breaks saving', async () => {
  const { window: win } = await createApp();
  win.document.getElementById('int-name').value = 'X';
  win.Storage.prototype.setItem = () => { throw new Error('full'); };
  win.Storage.prototype.removeItem = () => { throw new Error('locked'); };
  win.savePaneToStorage('internship', { name: 'X' });
  win.savePaneToStorage('internship', {});
  win.saveMetaToStorage();
  win.resetAllData();
  assert.equal(win.document.getElementById('int-name').value, '');
});
