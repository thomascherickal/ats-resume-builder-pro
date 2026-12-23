// JSON export / import of resume data.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./ats-harness');

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const toast = (win) => win.document.querySelector('.toast').textContent;

function open() {
  const downloads = [];
  return createApp({}, (win) => {
    win.URL.createObjectURL = (blob) => (downloads.push(blob), 'blob:mock');
    win.URL.revokeObjectURL = (url) => downloads.push(url);
    win.HTMLAnchorElement.prototype.click = function click() { downloads.push(this.download); };
  }).then((dom) => ({ win: dom.window, downloads }));
}

const fileList = (win, ...docs) => docs.map((text, i) => new win.File([text], `r${i}.json`));
const event = (files) => ({ target: { files, value: 'chosen' } });

test('saving with nothing filled in warns instead of downloading', async () => {
  const { win, downloads } = await open();
  win.saveJSONFiles();
  assert.match(toast(win), /No edits to save yet/);
  assert.deepEqual(downloads, []);
});

test('saving writes one JSON file per edited pane, named by type', async () => {
  const { win, downloads } = await open();
  win.document.getElementById('int-name').value = 'Ada';
  win.document.getElementById('pro-name').value = 'Grace';
  win.saveJSONFiles();
  assert.match(toast(win), /Saved 2 JSON files/);
  await wait(700);
  assert.deepEqual(downloads.filter((d) => typeof d === 'string' && d.endsWith('.json')),
    ['ats-resume-internship.json', 'ats-resume-professional.json']);
  win.document.getElementById('pro-name').value = '';
  win.saveJSONFiles();
  assert.match(toast(win), /Saved 1 JSON file$/);
});

test('loading a file fills its pane, restores the JD and switches to that tab', async () => {
  const { win } = await open();
  const doc = JSON.stringify({ type: 'fresher', targetJD: 'python '.repeat(5), data: { name: 'Lin' } });
  const evt = event(fileList(win, doc));
  win.loadJSONFiles(evt);
  await wait(60);
  assert.equal(win.document.getElementById('fre-name').value, 'Lin');
  assert.equal(win.document.getElementById('target-jd-input').value, 'python '.repeat(5));
  assert.equal(win.AppState.activeType, 'fresher');
  assert.match(toast(win), /Loaded 1 JSON file$/);
  assert.equal(evt.target.value, '');
});

test('several files load together and the toast pluralises', async () => {
  const { win } = await open();
  const a = JSON.stringify({ type: 'executive', data: { name: 'A' } });
  const b = JSON.stringify({ name: 'B' });
  win.loadJSONFiles(event(fileList(win, a, b)));
  await wait(80);
  assert.match(toast(win), /Loaded 2 JSON files/);
  assert.equal(win.document.getElementById('exe-name').value, 'A');
  assert.equal(win.document.getElementById('int-name').value, 'B');
});

test('a file of the wrong shape or an unknown type is handled', async () => {
  const { win } = await open();
  win.loadJSONFiles(event(fileList(win, '{not json')));
  await wait(60);
  assert.match(toast(win), /Invalid JSON file: r0\.json/);
  win.loadJSONFiles(event(fileList(win, JSON.stringify({ type: 'wizard', data: { name: 'Z' } }))));
  await wait(60);
  assert.equal(win.document.getElementById('int-name').value, 'Z');
});

test('no files, no event and no target do nothing', async () => {
  const { win } = await open();
  [undefined, {}, { target: {} }, event([])].forEach((evt) => win.loadJSONFiles(evt));
  assert.equal(win.document.querySelector('.toast'), null);
});
