/* ════ FRESHER ATS EXPERT SYSTEM (NOV 2026) ════ */
var FresherATS = (function () {
  var R = ATSReport,
    S = R.S;

  function summary(sum) {
    var w = R.wordCount(sum),
      sg = [],
      s = 0;
    if (w >= 40 && w <= 80) s = 10;
    else if (w >= 20) {
      s = 6;
      sg.push(S('warning', 'Expand summary to 40-60 words with target role & top 3 skills', 4));
    } else if (w > 0) {
      s = 3;
      sg.push(S('critical', 'Summary too brief — write 2-4 targeted sentences', 7));
    } else sg.push(S('critical', 'Add professional summary — ATS & recruiters scan this first', 10));
    return R.cat('Professional Summary', s, 10, sg);
  }

  function education(d) {
    var edu = R.firstEducation(d),
      sg = [],
      s = 0;
    s += R.check(R.hasSchool(edu), 3, sg, S('critical', 'Add university name', 3));
    s += R.check(edu.degree && edu.major, 4, sg, S('critical', 'Add degree and major field of study', 4));
    var gpa = edu.gpa && parseFloat(edu.gpa) >= 3.0;
    s += R.check(gpa, 3, sg, S('warning', 'Include GPA if 3.0+/4.0 or 7.0+/10', 3));
    var cw = edu.coursework && edu.coursework.length > 10;
    s += R.check(cw, 2, sg, S('info', 'List 4-6 relevant courses to align with job requirements', 2));
    return R.cat('Education', Math.min(s, 12), 12, sg);
  }

  function projects(d) {
    var proj = d.projects || [],
      sg = [];
    var count = function (test) {
      return proj.filter(test).length;
    };
    var s = R.tiered(proj.length, [[3, 6], [2, 4], [1, 2]], sg,
      S('critical', 'Add 2-3 significant projects with technical & architectural details', 6));
    var linked = count(function (p) {
      return p.github && p.github.length > 3;
    });
    s += R.check(linked >= 2, 5, sg, S('warning', 'Link all projects to GitHub repositories', 5));
    var metrics = count(function (p) {
      return p.description && /\d+/.test(p.description);
    });
    s += R.check(metrics >= 1, 4, sg,
      S('warning', 'Add metrics to projects: users, latency, scale, accuracy', 4));
    return R.cat('Projects & Portfolio', Math.min(s, 15), 15, sg);
  }

  var TIPS = [
    '💡 Write a targeted 40-60 word summary with role & 2026 stack keywords',
    '💡 Add measurable impact to every project: "1,000+ daily requests, 99.9% uptime"',
    '💡 Tailor skills section to match the Target JD keywords verbatim',
    '💡 Add Credly or digital verification URLs to all certifications',
  ];

  function analyze(d) {
    var sum = d.summary || '';
    var texts = R.field(d.projects, 'description').concat(R.field(d.experience, 'responsibilities'));
    var vr = ATSEngine.checkActionVerbs(texts),
      kw = ATSEngine.checkKeywordDensity(d, 'tech');
    var cats = [
      R.contactCat(d, 'Contact & Online Presence', 15, 0.6, 0.7),
      summary(sum),
      education(d),
      R.skillsCat(d, 'Technical Skills', 15, 1.5),
      projects(d),
      FresherParts.experience(d),
      FresherParts.certifications(d),
      FresherParts.publications(d),
      R.cat('Action Verbs & 2026 Keywords', Math.min(Math.round(vr.score * 0.4 + kw.score * 0.4), 8), 8,
        vr.suggestions.concat(kw.suggestions)),
    ];
    return R.build(cats, ATSEngine.checkWritingHygiene([sum].concat(texts)).suggestions, TIPS, 9);
  }

  return { analyze: analyze };
})();
