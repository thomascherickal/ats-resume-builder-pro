/* ════ QUANTIFIED ACHIEVEMENT CHECK ════ */
(function () {
  var METRICS = [
    /\d+(\.\d+)?%/g,
    /[$€£₹]\s*\d+(\.\d+)?/g,
    /\d+(\.\d+)?\s*(million|billion|thousand|k|M|B)\b/gi,
    /\d+(\.\d+)?x\b/gi,
    /increased by \d+/gi,
    /reduced by \d+/gi,
    /saved [$€£₹]?\d+/gi,
    /\d+\+?\s*(users|clients|customers|employees|engineers|team members|projects|requests|students|countries)/gi,
    /\d+\s*(years|months|ms|s|rps|qps)\b/gi,
    /\b(p95|p99|sla|arr|mrr|nrr|roi|nps|f1)\b[^.\n]{0,18}\d+/gi,
  ];

  ATSEngine.checkQuantifiedAchievements = function (t) {
    var all = Array.isArray(t) ? t.join(' ') : t || '',
      count = 0;
    METRICS.forEach(function (p) {
      var m = all.match(p);
      if (m) count += m.length;
    });
    var s = count >= 5 ? 15 : count >= 3 ? 11 : count >= 2 ? 8 : count >= 1 ? 4 : 0;
    var S = ATSReport.S;
    var sg = [
      count < 3
        ? S(count === 0 ? 'critical' : 'warning',
          'Add quantified impact (%, $, p95 latency, ARR, users). E.g., "Cut p95 latency by 42%"', 15 - s)
        : S('good', 'Great! ' + count + ' quantified metrics detected', s),
    ];
    return { score: s, max: 15, suggestions: sg, count: count };
  };
})();
