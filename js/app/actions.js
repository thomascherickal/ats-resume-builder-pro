/* ════ TOP-LEVEL ACTIONS: GENERATE, PDF DOWNLOAD, TOASTS ════ */
function generateResume(type) {
  var d = collectData(type);
  AppState.formData[type] = d;
  savePaneToStorage(type, d);
  refreshOutputs(type, d);
  switchPreviewTab('preview');
  showToast('✅ Generated Light & Dark mode resumes! Check the preview →', 'success');
}

function downloadPDF(type, theme) {
  var h = AppState.currentResumeHTML;
  if (!h) {
    h = ResumeBuilder.build(type, collectData(type));
    AppState.currentResumeHTML = h;
  }
  var mode = theme === 'dark' ? 'dark' : 'light';
  PDFExport.exportPDF(h, type, (AppState.formData[type] || {}).name || 'Resume', mode);
  showToast('📄 Opening ' + (mode === 'dark' ? 'Dark' : 'Light') + ' Mode PDF export...', 'info');
}

function showToast(msg, type) {
  var ex = document.querySelector('.toast');
  if (ex) ex.remove();
  var t = document.createElement('div');
  t.className = 'toast ' + (type || 'info');
  t.setAttribute('role', 'status');
  t.setAttribute('aria-live', 'polite');
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      t.classList.add('show');
    });
  });
  setTimeout(function () {
    t.classList.remove('show');
    setTimeout(function () {
      if (t.parentNode) t.parentNode.removeChild(t);
    }, 400);
  }, 3200);
}
