/* ════ DELETE ALL DATA AND START FRESH ════ */
function clearPane(type) {
  var p = document.getElementById('form-' + type);
  if (p)
    p.querySelectorAll('input,textarea,select').forEach(function (el) {
      el.value = '';
      if (el.tagName === 'SELECT') el.selectedIndex = 0;
    });
  ['experience', 'project', 'certification', 'publication'].forEach(function (et) {
    var c = getEntryContainer(type, et);
    if (c) c.innerHTML = '';
  });
  updateSummaryCount(type);
  seedDefaultEntriesFor(type);
  try {
    localStorage.removeItem(STORAGE_PREFIX + type);
  } catch (e) {}
}

function resetAllData() {
  if (!confirm('Delete all resume data across all panes and start fresh?')) return;
  RESUME_TYPES.forEach(clearPane);
  try {
    localStorage.removeItem(STORAGE_PREFIX + 'meta');
  } catch (e) {}
  setVal('target-jd-input', '');
  AppState.formData = {};
  AppState.targetJD = '';
  AppState.currentResumeHTML = '';
  updatePreview('');
  renderATS(null);
  renderJDMatch({});
  showToast('↺ All data deleted — started fresh', 'info');
}

function clearForm() {
  resetAllData();
}
