/* ════ 2026 KEYWORD DENSITY / JD ALIGNMENT CHECK ════ */
(function () {
  var S = ATSReport.S;

  function jdAlignment(jd) {
    var s = Math.round((jd.matchPct / 100) * 10);
    if (jd.matchPct >= 70)
      return { s: s, sg: S('good', 'Strong JD alignment: ' + jd.matchPct + '% of target job keywords matched', s) };
    return { s: s, sg: S(jd.matchPct < 40 ? 'critical' : 'warning',
      'JD match is ' + jd.matchPct + '%. Add missing keywords: ' + jd.missing.slice(0, 5).join(', '), 10 - s) };
  }

  function techCurrency(matched) {
    var n = matched.length,
      s = n >= 8 ? 10 : n >= 5 ? 7 : n >= 3 ? 5 : n >= 1 ? 3 : 0;
    if (n >= 5)
      return { s: s, sg: S('good', 'Strong 2026 tech currency (' + n + ' modern keywords detected)', s) };
    var rec = TECH_2026.filter(function (k) {
      return matched.indexOf(k) === -1;
    }).slice(0, 5);
    return { s: s, sg: S(n < 2 ? 'warning' : 'info',
      'Include current 2026 stack/domain keywords where relevant (e.g., ' + rec.join(', ') +
      ') or paste a Target JD', 10 - s) };
  }

  ATSEngine.checkKeywordDensity = function (d) {
    var flat = ATSEngine.flattenResumeText(d);
    var matched = TECH_2026.filter(function (k) {
      return flat.indexOf(k) !== -1;
    });
    var jd = typeof AppState !== 'undefined' && AppState.targetJD
      ? ATSEngine.analyzeJDMatch(d, AppState.targetJD) : null;
    var r = jd && jd.totalKeywords > 0 ? jdAlignment(jd) : techCurrency(matched);
    return { score: Math.min(r.s, 10), max: 10, suggestions: [r.sg], matched: matched };
  };
})();
