/* ════ TABS, LIVE REFRESH AND DEBOUNCED FORM CHANGES ════ */
function setActive(selector, attr, value) {
  document.querySelectorAll(selector).forEach(function (b) {
    var on = b.dataset[attr] === value;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
}

/** Rebuilds the resume preview, ATS score and JD match for `type` from `d`. */
function refreshOutputs(type, d) {
  var h = ResumeBuilder.build(type, d);
  AppState.currentResumeHTML = h;
  updatePreview(h);
  renderATS(runATS(type, d));
  renderJDMatch(d);
}

function switchTab(type, silent) {
  AppState.activeType = type;
  setActive('.tab-btn', 'type', type);
  document.querySelectorAll('.resume-form-page').forEach(function (p) {
    p.style.display = p.id === 'form-' + type ? 'block' : 'none';
  });
  refreshOutputs(type, AppState.formData[type] || collectData(type));
  if (!silent) saveMetaToStorage();
}

function switchPreviewTab(tab, silent) {
  AppState.activePreviewTab = tab;
  setActive('.preview-tab-btn', 'tab', tab);
  document.getElementById('preview-pane').style.display = tab === 'preview' ? 'block' : 'none';
  document.getElementById('ats-pane').style.display = tab === 'ats' ? 'block' : 'none';
  if (!silent) saveMetaToStorage();
}

function onJDChange() {
  var el = document.getElementById('target-jd-input');
  AppState.targetJD = el ? el.value : '';
  saveMetaToStorage();
  onFormChange(AppState.activeType);
}

function onFormChange(type) {
  clearTimeout(AppState.debounce[type]);
  AppState.debounce[type] = setTimeout(function () {
    var d = collectData(type);
    AppState.formData[type] = d;
    savePaneToStorage(type, d);
    updateSummaryCount(type);
    refreshOutputs(type, d);
  }, 250);
}
