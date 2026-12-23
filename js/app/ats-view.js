/* ════ ATS SCORE VIEW: SUGGESTIONS AND THE SCORE PANEL ════ */
var SUGGESTION_KINDS = {
  critical: { cls: 'critical', icon: '🔴', title: 'Critical Fix' },
  good: { cls: 'good', icon: '✅', title: 'Great!' },
  info: { cls: 'info', icon: 'ℹ️', title: 'Tip' },
  warning: { cls: '', icon: '⚠️', title: 'Improvement' },
};
var EMPTY_ATS =
  '<div class="empty-state"><div class="empty-state-icon">🎯</div><div class="empty-state-title">ATS Score' +
  '</div><div class="empty-state-text">Start filling in your resume to see your real-time ATS score and ' +
  'expert optimization tips.</div></div>';

function suggestionHtml(s) {
  var k = SUGGESTION_KINDS[s.type] || { cls: '', icon: 'ℹ️', title: 'Improvement' };
  var pts = s.points ? '<span class="suggestion-points">+' + s.points + 'pts</span>' : '';
  return '<div class="suggestion-item ' + k.cls + '"><div class="suggestion-header"><span>' + k.icon +
    '</span><span class="suggestion-title">' + k.title + '</span>' + pts + '</div><div class="suggestion-text">' +
    s.text + '</div></div>';
}

function strengthHtml(s) {
  return '<div class="suggestion-item good"><div class="suggestion-header"><span>✅</span>' +
    '<span class="suggestion-title">Strength</span></div><div class="suggestion-text">' + s.text + '</div></div>';
}

function listBlock(title, html) {
  return html ? '<div class="breakdown-title" style="margin-top:12px">' + title +
    '</div><div class="suggestions-list">' + html + '</div>' : '';
}

function scoreHeroHtml(r, sc, col) {
  var circ = 2 * Math.PI * 44;
  return '<div class="score-hero"><div class="score-circle"><svg aria-hidden="true" viewBox="0 0 100 100" ' +
    'width="110" height="110"><circle class="score-track" cx="50" cy="50" r="44"/><circle class="score-fill" ' +
    'cx="50" cy="50" r="44" stroke="' + col + '" stroke-dasharray="' + circ + '" stroke-dashoffset="' +
    (circ - (sc / 100) * circ) + '"/></svg><div class="score-number" style="color:' + col + '">' + sc +
    '</div></div><div class="score-label">Nov 2026 ATS Score</div><div class="score-grade" style="color:' +
    col + '">' + r.grade + '</div></div>';
}

function renderATS(r) {
  var panel = document.getElementById('ats-score-container');
  if (!panel) return;
  if (!r) {
    panel.innerHTML = EMPTY_ATS;
    return;
  }
  var sc = r.score || 0,
    cats = r.categories || [];
  var below = cats.filter(function (c) {
    return c.max > 0 && c.score < c.max;
  });
  var tips = (r.suggestions || []).concat(r.expertTips || []).map(suggestionHtml).join('');
  var strengths = (r.goodItems || []).slice(0, 3).map(strengthHtml).join('');
  panel.innerHTML = '<div>' + scoreHeroHtml(r, sc, ATSEngine.getScoreColor(sc)) + gapBannerHtml(sc, below) +
    '<div class="ats-breakdown"><div class="breakdown-title">Score Breakdown &amp; Path to 100%</div>' +
    cats.map(categoryHtml).join('') + '</div>' + listBlock('Optimization Suggestions', tips) +
    listBlock('Your Strengths', strengths) + '</div>';
}
