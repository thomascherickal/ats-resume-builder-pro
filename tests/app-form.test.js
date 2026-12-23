// Form <-> data round trips, entry cards and debounced updates.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./ats-harness');

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const covers = (got, want) => (typeof want !== 'object' ? got === want
  : Object.entries(want).every(([k, v]) => covers(got[k], v)));
const roles = (win) => [...win.document.querySelectorAll('#pro-experience-container [data-field="role"]')].map((e) => e.value);

test('every pane survives a populate then collect round trip', async () => {
  const { window: win } = await createApp();
  const sample = {
    internship: { name: 'I', targetRole: 'R', education: [{ university: 'U', degree: 'B.Tech', major: 'M', gradYear: '2027', gpa: '9', coursework: 'C' }],
      skills: { Languages: 'js', Frameworks: 'f', Tools: 't', Databases: 'd' }, extracurriculars: 'x', awards: 'a' },
    fresher: { name: 'F', summary: 'S', blog: 'b', skills: { Cloud: 'c', Soft: 's' } },
    professional: { name: 'P', currentTitle: 'T', twitter: 'tw', education: [{ degree: 'B.Tech', university: 'U', gradYear: '1' }],
      skills: { Data: 'd', Practices: 'p' } },
    executive: { name: 'E', executiveTitle: 'Chief', companyUrl: 'c.io', competencies: 'a, b', boardRoles: 'x',
      education: [{ degree: 'MBA', university: 'U', year: '1' }, { degree: 'BS', university: 'V', year: '2' }],
      skills: { Leadership: 'l', Technical: 't', Operations: 'o' } },
  };
  Object.entries(sample).forEach(([type, d]) => {
    win.populateForm(type, { ...d, experience: [{ role: 'Dev', company: 'Co' }], projects: [{ name: 'Proj' }],
      certifications: [{ name: 'Cert' }], publications: [{ title: 'Pub' }] });
    const back = JSON.parse(JSON.stringify(win.collectData(type)));
    Object.entries(d).filter(([k]) => k !== 'executiveTitle').forEach(([k, v]) => assert.ok(covers(back[k], v), `${type}.${k}`));
    assert.equal(back.experience[0].role, 'Dev');
  });
  assert.equal(win.collectData('executive').currentTitle, 'Chief');
  assert.equal(win.collectData('executive').executiveTitle, 'Chief');
  assert.equal(win.collectData('executive').education.length, 2);
  win.document.getElementById('exe-edu-degree2').value = '';
  win.document.getElementById('exe-edu-school2').value = '';
  assert.equal(win.collectData('executive').education.length, 1);
  win.populateForm('executive', null);
  win.populateForm('executive', 'text');
  assert.equal(win.document.getElementById('exe-name').value, 'E');
});

test('the word counter shows its target and colour for each length', async () => {
  const { window: win } = await createApp();
  const count = (type, text) => {
    win.document.getElementById(`${type.slice(0, 3)}-summary`).value = text;
    win.updateSummaryCount(type);
    const el = win.document.getElementById(`${type.slice(0, 3)}-summary-count`);
    return [el.textContent, el.style.color];
  };
  assert.deepEqual(count('fresher', ''), ['0 words — aim for 40-60', 'rgb(139, 155, 180)']);
  assert.deepEqual(count('executive', 'one two'), ['2 words — aim for 60-100', 'rgb(255, 176, 32)']);
  assert.equal(count('professional', 'w '.repeat(50))[1], 'rgb(0, 229, 160)');
  assert.equal(count('professional', 'w '.repeat(101))[1], 'rgb(255, 176, 32)');
  win.updateSummaryCount('internship');
});

test('cards move up and down, ignore the ends and unknown ids, and can be removed', async () => {
  const { window: win } = await createApp();
  win.addEntry('professional', 'experience', { role: 'B' }, true);
  win.addEntry('professional', 'experience', { role: 'C' }, true);
  win.document.querySelector('#pro-experience-container [data-field="role"]').value = 'A';
  const id = (n) => win.document.querySelectorAll('#pro-experience-container .entry-card')[n].id.slice(6);
  win.moveEntry(id(0), -1);
  win.moveEntry(id(2), 1);
  win.moveEntry(id(1), 0);
  win.moveEntry('nope', 1);
  assert.deepEqual(roles(win), ['A', 'B', 'C']);
  win.moveEntry(id(0), 1);
  assert.deepEqual(roles(win), ['B', 'A', 'C']);
  win.moveEntry(id(2), -1);
  assert.deepEqual(roles(win), ['B', 'C', 'A']);
  win.removeEntry('nope');
  win.removeEntry(id(1));
  await wait(260);
  assert.deepEqual(roles(win), ['B', 'A']);
});

test('addEntry ignores unknown containers and entry types and tolerates odd initial values', async () => {
  const { window: win } = await createApp();
  const before = win.document.querySelectorAll('.entry-card').length;
  win.addEntry('executive', 'project');
  win.addEntry('professional', 'hobby');
  assert.equal(win.document.querySelectorAll('.entry-card').length, before);
  win.addEntry('professional', 'project', 'text', true);
  win.addEntry('professional', 'project', { name: 'N', unknownField: 1 });
  assert.equal(win.document.querySelectorAll('#pro-projects-container .entry-card').length, 3);
});
