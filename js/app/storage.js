/* ════ RESTORE FROM / FLUSH TO LOCAL STORAGE ════ */
function seedDefaultEntriesFor(type) {
  addEntry(type, 'project', null, true);
  addEntry(type, 'experience', null, true);
  addEntry(type, 'certification', null, true);
  if (type !== 'internship') addEntry(type, 'publication', null, true);
}

function restoreMeta() {
  var raw = localStorage.getItem(STORAGE_PREFIX + 'meta');
  if (!raw) return;
  var meta = JSON.parse(raw);
  if (meta.targetJD) {
    AppState.targetJD = meta.targetJD;
    setVal('target-jd-input', meta.targetJD);
  }
  if (meta.activeType && RESUME_TYPES.indexOf(meta.activeType) !== -1) AppState.activeType = meta.activeType;
  if (meta.activePreviewTab === 'preview' || meta.activePreviewTab === 'ats')
    AppState.activePreviewTab = meta.activePreviewTab;
}

/** Restores every saved pane (seeding empty ones); returns how many were restored. */
function restorePanes() {
  var restored = 0;
  RESUME_TYPES.forEach(function (type) {
    var raw = localStorage.getItem(STORAGE_PREFIX + type);
    var parsed = raw ? JSON.parse(raw) : null;
    var d = parsed && parsed.data ? parsed.data : parsed;
    if (hasResumeData(d)) {
      populateForm(type, d);
      AppState.formData[type] = d;
      restored++;
    } else seedDefaultEntriesFor(type);
  });
  return restored;
}

function loadFromStorage() {
  var restoredCount = 0;
  try {
    restoreMeta();
    restoredCount = restorePanes();
  } catch (e) {
    RESUME_TYPES.forEach(seedDefaultEntriesFor);
  }
  switchTab(AppState.activeType, true);
  switchPreviewTab(AppState.activePreviewTab, true);
  if (restoredCount > 0)
    showToast('♻️ Restored saved data for ' + restoredCount + (restoredCount === 1 ? ' pane' : ' panes'), 'info');
  else {
    renderATS(null);
    updatePreview('');
  }
}

function flushAllToStorage() {
  var jdEl = document.getElementById('target-jd-input');
  if (jdEl) AppState.targetJD = jdEl.value;
  RESUME_TYPES.forEach(function (type) {
    if (AppState.debounce[type]) {
      clearTimeout(AppState.debounce[type]);
      delete AppState.debounce[type];
    }
    var d = collectData(type);
    AppState.formData[type] = d;
    savePaneToStorage(type, d);
  });
  saveMetaToStorage();
}

window.addEventListener('beforeunload', flushAllToStorage);
window.addEventListener('pagehide', flushAllToStorage);
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'hidden') flushAllToStorage();
});
