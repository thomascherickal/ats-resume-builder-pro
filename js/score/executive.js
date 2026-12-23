/* ════ EXECUTIVE ATS EXPERT SYSTEM (NOV 2026) ════ */
var ExecutiveATS = (function () {
  var R = ATSReport,
    S = R.S;
  function experience(exp, text) {
    var sg = [];
    var s = R.tiered(exp.length, [[4, 5], [2, 3], [1, 1]], sg,
      S('critical', 'Work experience is empty — primary section for executive resumes', 5));
    s += R.check(/p&l|\$\d|revenue|profit|ebitda|arr|budget|million|billion/i.test(text), 6, sg,
      S('critical', 'Include P&L ownership in EVERY senior role: "$X million P&L"', 6));
    s += R.check(/team of \d+|\d+ (engineers|employees|people|staff)/i.test(text), 4, sg,
      S('critical', 'State team size: "Led 150-person organization"', 4));
    var n = ATSEngine.checkQuantifiedAchievements([text]).count;
    s += R.tiered(n, [[8, 5], [4, 3]], sg,
      S('critical', 'Every bullet needs a metric. Executives must prove ROI: %, $, x growth, # FTEs', 5));
    return R.cat('Executive Experience', Math.min(s, 20), 20, sg);
  }

  function leadership(all) {
    var sg = [];
    var s = R.check(/million|billion|\$[0-9]/i.test(all), 5, sg,
      S('critical', 'Financial scale ($M, $B) must appear in experience bullets', 5));
    s += R.check(/\d+%|\d+x growth|YoY|year-over-year/i.test(all), 5, sg,
      S('warning', 'Show growth metrics: YoY%, ARR/NRR growth rates, market expansion', 5));
    s += R.check(/team|organization|headcount|FTE|employees|\d+ people/i.test(all), 5, sg,
      S('warning', 'Include organizational scope in all senior roles', 5));
    return R.cat('Leadership & Scale Metrics', Math.min(s, 15), 15, sg);
  }

  var TIPS = [
    '💡 Lead every role bullet with dollar/revenue impact: "$50M ARR", "2x revenue growth"',
    '💡 Show 2026 board priorities: AI Governance, FinOps ROI, Cyber Resilience',
    '💡 Core Competencies section must use exact C-Suite JD language',
    '💡 LinkedIn must mirror resume exactly — executive search cross-references both',
  ];

  function analyze(d) {
    var sum = d.summary || '',
      exp = d.experience || [];
    var text = R.field(exp, 'responsibilities').join('\n'),
      all = JSON.stringify(d);
    var cats = [
      R.contactCat(d, 'Contact & Executive Presence', 8, 0.3, 0.5),
      ExecParts.summary(sum),
      ExecParts.competencies(d),
      experience(exp, text),
      leadership(all),
      ExecParts.board(d),
      ExecParts.publications(d),
      ExecParts.education(d.education || []),
      ExecParts.keywords(all.toLowerCase()),
    ];
    return R.build(cats, ATSEngine.checkWritingHygiene([sum, text]).suggestions, TIPS, 10);
  }

  return { analyze: analyze };
})();
