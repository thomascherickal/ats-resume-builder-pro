/* ════ TARGET JOB DESCRIPTION MATCHING ════ */
(function () {
  function jdFrequencies(jdText) {
    var tokens = jdText.toLowerCase().match(/[a-z0-9][a-z0-9+#.\-\/]{1,24}/g) || [];
    var freq = {};
    tokens.forEach(function (tok) {
      var clean = tok.replace(/^[.\-\/]+|[.\-\/]+$/g, '');
      if (clean.length < 2 || JD_STOP[clean] || /^\d+$/.test(clean)) return;
      freq[clean] = (freq[clean] || 0) + 1;
    });
    TECH_2026.forEach(function (p) {
      if (p.indexOf(' ') !== -1 && jdText.toLowerCase().indexOf(p) !== -1) freq[p] = (freq[p] || 0) + 2;
    });
    return freq;
  }

  ATSEngine.analyzeJDMatch = function (d, jdText) {
    if (!jdText || jdText.trim().length < 20)
      return { matchPct: 0, matched: [], missing: [], totalKeywords: 0 };
    var resume = ATSEngine.flattenResumeText(d),
      freq = jdFrequencies(jdText);
    var kws = Object.keys(freq)
      .sort(function (a, b) {
        return freq[b] - freq[a];
      })
      .slice(0, 22);
    var matched = kws.filter(function (k) {
      return resume.indexOf(k) !== -1;
    });
    var missing = kws.filter(function (k) {
      return resume.indexOf(k) === -1;
    });
    var pct = kws.length ? Math.round((matched.length / kws.length) * 100) : 0;
    return { matchPct: pct, matched: matched, missing: missing, totalKeywords: kws.length };
  };
})();
