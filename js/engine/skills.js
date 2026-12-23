/* ════ SKILLS SECTION CHECK ════ */
(function () {
  var S = ATSReport.S;

  function countSkills(skills) {
    if (!skills) return 0;
    if (Array.isArray(skills)) return skills.length;
    if (typeof skills !== 'object') return 0;
    return Object.keys(skills).reduce(function (n, k) {
      var v = skills[k];
      if (Array.isArray(v)) return n + v.length;
      if (typeof v !== 'string') return n;
      return n + v.split(',').filter(function (x) {
        return x.trim();
      }).length;
    }, 0);
  }

  ATSEngine.checkSkillsSection = function (d) {
    var n = countSkills(d.skills),
      sg = [];
    var s = n >= 15 && n <= 35 ? 10 : n > 35 ? 8 : n >= 10 ? 8 : n >= 6 ? 5 : n >= 3 ? 3 : 0;
    if (n > 35)
      sg.push(S('info', 'Keep skills focused (15-30 core skills) to avoid ATS keyword stuffing flags', 2));
    if (n < 10)
      sg.push(S(n < 5 ? 'critical' : 'warning',
        'Add more categorized skills. 2026 ATS expects 12-25 relevant skills. Current: ' + n, 10 - s));
    else if (n <= 35)
      sg.push(S('good', n + ' categorized skills listed — well optimized for ATS parsing', s));
    return { score: s, max: 10, suggestions: sg, count: n };
  };
})();
