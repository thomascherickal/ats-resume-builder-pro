/* ════ ATS SCORE VIEW: GAP BANNER AND CATEGORY BREAKDOWN ════ */
function gapBannerHtml(sc, belowCats) {
  if (sc >= 100)
    return '<div class="score-gap-perfect">✅ Perfect 100% ATS Score — all categories meet 2026 ATS standards!</div>';
  var summary = belowCats.map(function (c) {
    return c.name + ' (' + c.score + '/' + c.max + ')';
  }).join(', ');
  return '<div class="score-gap-box"><div class="score-gap-title">⚠️ Why your score is below 100% (' + sc +
    '% — missing ' + Math.max(0, 100 - sc) + ' pts)</div><div>' + belowCats.length + ' ' +
    (belowCats.length === 1 ? 'category is' : 'categories are') + ' below 100%' +
    (summary ? ': <strong>' + summary + '</strong>' : '') +
    '. Complete the changes listed under each category below to reach 100%.</div></div>';
}

function fixItemsHtml(c, diff) {
  var fixes = (c.suggestions || []).filter(function (s) {
    return s && s.type !== 'good' && s.text;
  });
  if (!fixes.length)
    return '<li>Add stronger, metric-backed details in this section to earn the remaining ' + diff + ' pts.</li>';
  return fixes.map(function (s) {
    return '<li>' + s.text + (s.points ? ' <strong>(+' + s.points + ' pts)</strong>' : '') + '</li>';
  }).join('');
}

function categoryGapHtml(c, pct) {
  if (!(c.max > 0)) return '';
  if (c.score >= c.max) return '<div class="breakdown-perfect">✓ 100% — Full marks in this category</div>';
  var diff = c.max - c.score;
  return '<div class="breakdown-gap"><div class="breakdown-gap-why">Why below 100%: ' + pct + '% (' + diff +
    ' ' + (diff === 1 ? 'pt' : 'pts') + ' short of ' + c.max + '/' + c.max +
    ')</div><div><strong>Changes to reach 100%:</strong><ul class="breakdown-fixes">' +
    fixItemsHtml(c, diff) + '</ul></div></div>';
}

function categoryHtml(c) {
  var ratio = c.score / c.max;
  var color = ratio >= 0.75 ? '#00e5a0' : ratio >= 0.5 ? '#ffb020' : '#ff4560';
  var pct = c.max > 0 ? Math.round(ratio * 100) : 0;
  return '<div class="breakdown-item"><div class="breakdown-row"><span class="breakdown-name">' + c.name +
    '</span><span class="breakdown-score" style="color:' + color + '">' + c.score + '/' + c.max + ' (' + pct +
    '%)</span></div><div class="breakdown-bar"><div class="breakdown-fill" style="width:' + pct +
    '%;background:' + color + '"></div></div>' + categoryGapHtml(c, pct) + '</div>';
}
