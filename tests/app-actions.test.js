// Generate, PDF download, toasts and reset.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./ats-harness');

const toasts = (win) => [...win.document.querySelectorAll('.toast')].map((t) => t.textContent);
const instant = (win, run) => {
  const real = win.setTimeout;
  win.setTimeout = (fn) => fn();
  try { run(); } finally { win.setTimeout = real; }
};

test('download builds the resume when none is cached and names the file from the saved name', async () => {
  const { window: win } = await createApp();
  const pages = [];
  win.open = () => ({ document: { write: (html) => pages.push(html), close() {} } });
  win.document.getElementById('int-name').value = 'Ada Lovelace';
  win.AppState.currentResumeHTML = '';
  win.downloadPDF('internship', 'sepia');
  assert.match(pages[0], /<title>Resume — ATS Optimized \(Light Mode\)<\/title>/);
  win.AppState.formData.internship = { name: 'Ada' };
  win.downloadPDF('internship', 'dark');
  assert.match(pages[1], /<title>Ada — ATS Optimized \(Dark Mode\)<\/title>/);
  assert.match(pages[1], /class="resume-doc dark-mode /);
  assert.match(toasts(win)[0], /Dark Mode PDF export/);
});

test('a blocked popup alerts the user and writes nothing', async () => {
  const { window: win } = await createApp();
  const alerts = [];
  win.alert = (m) => alerts.push(m);
  win.open = () => null;
  win.PDFExport.exportPDF('<div class="resume-doc x"></div>', 'internship', 'Resume', 'light');
  assert.deepEqual(alerts, ['Please allow popups for PDF export.']);
});

test('a toast replaces the previous one and removes itself', async () => {
  const { window: win } = await createApp();
  win.showToast('first');
  win.showToast('second', 'success');
  assert.deepEqual(toasts(win), ['second']);
  assert.ok(win.document.querySelector('.toast.success'));
  instant(win, () => win.showToast('gone'));
  assert.deepEqual(toasts(win), []);
  const queue = [];
  win.setTimeout = (fn) => queue.push(fn);
  win.showToast('detached');
  win.document.querySelector('.toast').remove();
  while (queue.length) queue.shift()();
});

test('generate saves the pane, shows the preview tab and refreshes the score', async () => {
  const { window: win } = await createApp();
  win.document.getElementById('fre-name').value = 'Lin';
  win.switchPreviewTab('ats');
  win.generateResume('fresher');
  assert.equal(win.document.getElementById('preview-pane').style.display, 'block');
  assert.match(win.document.getElementById('resume-preview-container').textContent, /Lin/);
  assert.ok(win.localStorage.getItem('ats_resume_v1_fresher'));
  assert.match(toasts(win)[0], /Generated Light & Dark/);
});

test('reset asks first, then clears every pane, the JD and the storage', async () => {
  const { window: win } = await createApp({ ats_resume_v1_internship: '{"data":{"name":"Keep"}}' });
  win.confirm = () => false;
  win.resetAllData();
  assert.equal(win.document.getElementById('int-name').value, 'Keep');
  win.confirm = () => true;
  win.AppState.targetJD = 'x'.repeat(30);
  win.clearForm();
  assert.equal(win.document.getElementById('int-name').value, '');
  assert.equal(win.localStorage.getItem('ats_resume_v1_internship'), null);
  assert.equal(win.AppState.targetJD, '');
  assert.match(toasts(win)[0], /All data deleted/);
  assert.equal(win.document.getElementById('int-edu-degree').selectedIndex, 0);
});

test('reset copes with missing panes and select boxes', async () => {
  const { window: win } = await createApp();
  win.document.getElementById('form-executive').remove();
  const select = win.document.createElement('select');
  select.innerHTML = '<option>a</option><option>b</option>';
  select.selectedIndex = 1;
  win.document.getElementById('form-fresher').appendChild(select);
  win.resetAllData();
  assert.equal(select.selectedIndex, 0);
});
