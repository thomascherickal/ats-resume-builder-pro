/* ════ FORM -> DATA: collect resume data from the form ════ */
function collectEdu(f) {
  var rows = f.edu.map(function (row) {
    var e = {};
    Object.keys(row).forEach(function (k) {
      e[k] = v(f.prefix + '-' + row[k]);
    });
    return e;
  });
  return f.eduFilter ? rows.filter(function (e) {
    return e.degree || e.university;
  }) : rows;
}

function collectData(type) {
  var f = FORM_FIELDS[type],
    d = {};
  f.top.forEach(function (t) {
    if (t[0] === '$edu') d.education = collectEdu(f);
    else if (t[0] === '$skills') {
      d.skills = {};
      f.skills.forEach(function (s) {
        d.skills[s[0]] = v(f.prefix + '-' + s[1]);
      });
    } else {
      d[t[0]] = v(f.prefix + '-' + (t[1] || t[0]));
      if (t[2]) d[t[2]] = d[t[0]];
    }
  });
  d.experience = collectEntries(type, 'experience');
  d.projects = collectEntries(type, 'project');
  d.certifications = collectEntries(type, 'certification');
  d.publications = collectEntries(type, 'publication');
  return d;
}

function collectEntries(type, entryType) {
  var c = getEntryContainer(type, entryType);
  if (!c) return [];
  var entries = [];
  c.querySelectorAll('.entry-card').forEach(function (card) {
    var e = {};
    card.querySelectorAll('[data-field]').forEach(function (el) {
      e[el.dataset.field] = el.value ? el.value.trim() : '';
    });
    if (Object.values(e).some(Boolean)) entries.push(e);
  });
  return entries;
}
