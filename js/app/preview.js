/* ════ RESUME PREVIEW, ATS DISPATCH AND JD MATCH BADGE ════ */
var EMPTY_PREVIEW =
  '<div class="empty-state"><div class="empty-state-icon">📄</div><div class="empty-state-title">' +
  'Resume Preview</div><div class="empty-state-text">Fill in the form to see your ATS-optimized resume ' +
  'preview here in real-time.</div></div>';

function updatePreview(html) {
  var c = document.getElementById('resume-preview-container');
  if (!c) return;
  if (!html || html.length < 10) {
    c.innerHTML = EMPTY_PREVIEW;
    return;
  }
  var pdfBtn = function (theme, label) {
    return '<button type="button" class="btn-pdf" onclick="downloadPDF(AppState.activeType,\'' + theme +
      '\')">⬇ PDF (' + label + ')</button>';
  };
  var bar = function (mode, theme, label) {
    return '<div class="resume-version-bar"><span>' + mode + '</span>' + pdfBtn(theme, label) + '</div>';
  };
  var darkHtml = html.replace('class="resume-doc ', 'class="resume-doc dark-mode ');
  c.innerHTML = '<div class="resume-preview-wrapper">' + bar('☀️ Light Mode', 'light', 'Light') + html +
    '</div><div class="resume-preview-wrapper dark-mode">' + bar('🌙 Dark Mode', 'dark', 'Dark') + darkHtml +
    '</div>';
}

var ENGINES = {
  internship: InternshipATS,
  fresher: FresherATS,
  professional: ProfessionalATS,
  executive: ExecutiveATS,
};

function runATS(type, data) {
  var engine = Object.prototype.hasOwnProperty.call(ENGINES, type) && ENGINES[type];
  return engine ? engine.analyze(data) : null;
}

function jdChip(cls, mark, k) {
  return '<span class="jd-chip ' + cls + '">' + mark + ' ' + k + '</span>';
}

function renderJDMatch(d) {
  var badge = document.getElementById('jd-match-badge'),
    det = document.getElementById('jd-match-details');
  if (!badge || !det) return;
  var jd = AppState.targetJD || '';
  var m = jd.trim().length < 20 ? null : ATSEngine.analyzeJDMatch(d || {}, jd);
  det.innerHTML = '';
  if (!m) {
    badge.textContent = 'Paste JD';
    badge.style.color = 'var(--accent-blue)';
    return;
  }
  if (!m.totalKeywords) {
    badge.textContent = 'No keywords';
    return;
  }
  badge.textContent = m.matchPct + '% Match';
  badge.style.color = m.matchPct >= 70 ? '#00e5a0' : m.matchPct >= 45 ? '#ffb020' : '#ff4560';
  var chips = m.matched.slice(0, 8).map(jdChip.bind(null, 'matched', '✓'))
    .concat(m.missing.slice(0, 8).map(jdChip.bind(null, 'missing', '+'))).join('');
  det.innerHTML = '<div class="jd-chips">' + chips + '</div>';
}
