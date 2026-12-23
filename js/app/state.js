/* ════ APP STATE & LOCAL STORAGE PERSISTENCE ════ */
var AppState = {
  activeType: 'internship',
  activePreviewTab: 'preview',
  formData: {},
  currentResumeHTML: '',
  targetJD: '',
  debounce: {},
};
var RESUME_TYPES = ['internship', 'fresher', 'professional', 'executive'];
var STORAGE_PREFIX = 'ats_resume_v1_';

function hasResumeData(d) {
  if (!d || typeof d !== 'object') return false;
  return Object.keys(d).some(function (k) {
    var val = d[k];
    if (typeof val === 'string') return val.trim().length > 0;
    if (Array.isArray(val)) return val.some(hasResumeData);
    return !!val && typeof val === 'object' && hasResumeData(val);
  });
}

function saveMetaToStorage() {
  try {
    localStorage.setItem(STORAGE_PREFIX + 'meta', JSON.stringify({
      activeType: AppState.activeType,
      activePreviewTab: AppState.activePreviewTab,
      targetJD: AppState.targetJD || '',
      updatedAt: new Date().toISOString(),
    }));
  } catch (e) {}
}

function savePaneToStorage(type, data) {
  try {
    if (hasResumeData(data)) {
      var rec = { type: type, updatedAt: new Date().toISOString(), data: data };
      localStorage.setItem(STORAGE_PREFIX + type, JSON.stringify(rec));
    } else localStorage.removeItem(STORAGE_PREFIX + type);
    saveMetaToStorage();
  } catch (e) {}
}
