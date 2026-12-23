/* ════ FORM <-> DATA: populate the form from data and collect data from the form ════ */
function v(id) {
  var e = document.getElementById(id);
  return e ? e.value.trim() : '';
}

function setVal(id, val) {
  var el = document.getElementById(id);
  if (el) el.value = val || '';
}

function updateSummaryCount(type) {
  var wc = document.getElementById(type.substring(0, 3) + '-summary-count');
  if (!wc) return;
  var w = document.getElementById(type.substring(0, 3) + '-summary').value.trim().split(/\s+/).filter(Boolean).length;
  var target = type === 'executive' ? '60-100' : type === 'fresher' ? '40-60' : '40-80';
  wc.textContent = w + ' words — aim for ' + target;
  wc.style.color = w >= 40 && w <= 100 ? '#00e5a0' : w > 0 ? '#ffb020' : '#8b9bb4';
}

function getEntryContainer(type, entryType) {
  var p = type.substring(0, 3);
  return document.getElementById(p + '-' + entryType + '-container') ||
    document.getElementById(p + '-' + entryType + 's-container');
}

function populateEntries(type, entryType, list) {
  var c = getEntryContainer(type, entryType);
  if (!c) return;
  c.innerHTML = '';
  if (Array.isArray(list) && list.length > 0)
    list.forEach(function (item) {
      addEntry(type, entryType, item, true);
    });
}

function populateForm(type, d) {
  if (!d || typeof d !== 'object') return;
  var f = FORM_FIELDS[type],
    sk = d.skills || {};
  f.top.forEach(function (t) {
    if (t[0] === '$edu')
      f.edu.forEach(function (row, i) {
        var e = (d.education && d.education[i]) || {};
        Object.keys(row).forEach(function (k) {
          setVal(f.prefix + '-' + row[k], e[k]);
        });
      });
    else if (t[0] === '$skills')
      f.skills.forEach(function (s) {
        setVal(f.prefix + '-' + s[1], sk[s[0]]);
      });
    else setVal(f.prefix + '-' + (t[1] || t[0]), d[t[0]] || (t[2] && d[t[2]]));
  });
  populateEntries(type, 'experience', d.experience);
  populateEntries(type, 'project', d.projects);
  populateEntries(type, 'certification', d.certifications);
  populateEntries(type, 'publication', d.publications);
  updateSummaryCount(type);
}
