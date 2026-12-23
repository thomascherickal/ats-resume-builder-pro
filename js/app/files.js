/* ════ SAVE / LOAD RESUME DATA AS JSON FILES ════ */
function downloadJSON(item) {
  var payload = {
    type: item.type,
    targetJD: AppState.targetJD || '',
    updatedAt: new Date().toISOString(),
    data: item.data,
  };
  var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'ats-resume-' + item.type + '.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 1000);
}

function saveJSONFiles() {
  var edited = [];
  RESUME_TYPES.forEach(function (type) {
    var d = collectData(type);
    if (!hasResumeData(d)) return;
    AppState.formData[type] = d;
    savePaneToStorage(type, d);
    edited.push({ type: type, data: d });
  });
  if (edited.length === 0) return showToast('⚠️ No edits to save yet', 'error');
  edited.forEach(function (item, idx) {
    setTimeout(downloadJSON, idx * 250, item);
  });
  showToast('💾 Saved ' + edited.length + ' JSON ' + (edited.length === 1 ? 'file' : 'files'), 'success');
}

function importParsed(parsed) {
  var type = parsed.type && RESUME_TYPES.indexOf(parsed.type) !== -1 ? parsed.type : AppState.activeType;
  var d = parsed.data || parsed;
  if (parsed.targetJD) {
    AppState.targetJD = parsed.targetJD;
    setVal('target-jd-input', parsed.targetJD);
  }
  populateForm(type, d);
  AppState.formData[type] = d;
  savePaneToStorage(type, d);
  return type;
}

function loadJSONFiles(evt) {
  var files = evt && evt.target && evt.target.files ? Array.prototype.slice.call(evt.target.files) : [];
  if (!files.length) return;
  var loaded = 0;
  files.forEach(function (file) {
    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        var type = importParsed(JSON.parse(e.target.result));
        if (++loaded !== files.length) return;
        switchTab(type);
        showToast('📂 Loaded ' + loaded + ' JSON ' + (loaded === 1 ? 'file' : 'files'), 'success');
      } catch (err) {
        showToast('⚠️ Invalid JSON file: ' + file.name, 'error');
      }
    };
    reader.readAsText(file);
  });
  evt.target.value = '';
}
