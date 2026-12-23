/* ════ INTERNSHIP ATS EXPERT SYSTEM (NOV 2026) ════ */
var InternshipATS = (function () {
  var R = ATSReport,
    S = R.S;

  function education(d) {
    var edu = R.firstEducation(d),
      sg = [],
      s = 0;
    s += R.check(R.hasSchool(edu), 5, sg, S('critical', 'Add your university/college name', 5));
    s += R.check(edu.degree && edu.major, 5, sg, S('critical', 'Add degree type and major', 5));
    if (edu.gpa && parseFloat(edu.gpa) >= 3.0) s += 5;
    else if (edu.gpa) sg.push(S('info', 'GPA below 3.0 — consider omitting', 0));
    else sg.push(S('warning', 'Include GPA if 7.0+/10 or 3.0+/4.0', 5));
    var cw = edu.coursework && edu.coursework.length > 10;
    s += R.check(cw, 5, sg, S('warning', 'List relevant coursework for ATS keyword matching', 5));
    return R.cat('Education', Math.min(s, 20), 20, sg);
  }

  function projects(d) {
    var proj = d.projects || [],
      sg = [];
    var withField = function (name, min) {
      return proj.filter(function (p) {
        return p[name] && p[name].length > min;
      }).length;
    };
    var s = R.tiered(proj.length, [[3, 8], [2, 5], [1, 2]], sg,
      S('critical', 'Add 2-3 projects — primary proof of skills for 2026 interns', 8));
    s += R.tiered(withField('github', 3), [[2, 6], [1, 3]], sg,
      S('critical', 'Add GitHub links — recruiters & technical screeners check repos', 6));
    s += R.check(withField('demo', 3) >= 1, 3, sg,
      S('info', 'Live demo links (Vercel/HF Spaces) dramatically increase engagement', 3));
    s += R.check(withField('description', 30) >= 2, 3, sg,
      S('warning', 'Write detailed project descriptions with impact metrics', 3));
    return R.cat('Projects & GitHub', Math.min(s, 20), 20, sg);
  }

  function certifications(d) {
    var sg = [];
    var s = R.tiered((d.certifications || []).length, [[3, 10], [2, 7], [1, 4]], sg,
      S('warning', 'Add verified certs: AWS AI Practitioner, Google Cloud, DeepLearning.AI, Meta', 10));
    return R.cat('Certifications', s, 10, sg);
  }

  function analyze(d) {
    var kw = ATSEngine.checkKeywordDensity(d, 'tech');
    var texts = R.field(d.projects, 'description').concat(R.field(d.experience, 'responsibilities'));
    var vr = ATSEngine.checkActionVerbs(texts);
    var cats = [
      R.contactCat(d, 'Contact & Online Presence', 20, 0.75, 0.75),
      education(d),
      projects(d),
      R.skillsCat(d, 'Technical Skills', 15, 1.5),
      R.cat('2026 Keywords & JD Fit', Math.min(kw.score, 10), 10, kw.suggestions),
      certifications(d),
      R.cat('Action Verbs', Math.min(Math.round(vr.score * 0.5), 5), 5, vr.suggestions),
    ];
    return R.build(cats, ATSEngine.checkWritingHygiene(texts).suggestions, TIPS, 9);
  }

  var TIPS = [
    "💡 Lead with education — it's your strongest asset as a student",
    '💡 Shipped AI/web projects with GitHub + live demo links stand out in 2026',
    '💡 Quantify project impact: "Served 250+ users with <120ms p95 latency"',
    '💡 Paste the target internship JD above to verify exact keyword coverage',
  ];

  return { analyze: analyze };
})();
