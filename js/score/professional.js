/* ════ PROFESSIONAL ATS EXPERT SYSTEM (NOV 2026) ════ */
var ProfessionalATS = (function () {
  var R = ATSReport,
    S = R.S;

  function summary(sum) {
    var w = R.wordCount(sum),
      sg = [],
      s = 0;
    if (w >= 40 && w <= 80) s = 10;
    else if (w >= 20) {
      s = 6;
      sg.push(S('warning', 'Professional summary should be 40-80 words targeting the specific role', 4));
    } else if (w > 0) {
      s = 3;
      sg.push(S('critical', 'Expand: include years of experience, core specialization, value proposition', 7));
    } else
      sg.push(S('critical', 'Missing professional summary — ATS ranks this heavily for experienced hires', 10));
    return R.cat('Professional Summary', s, 10, sg);
  }

  function workExperience(exp, expText) {
    var sg = [];
    var s = R.tiered(exp.length, [[4, 8], [3, 6], [2, 4], [1, 2]], sg,
      S('critical', 'Work experience section is empty — critical for professional profiles', 8));
    var count = ATSEngine.checkQuantifiedAchievements([expText]).count;
    s += R.tiered(count, [[5, 5], [2, 2]], sg,
      S('critical', 'Quantify EVERY achievement: [Verb]+[Metric]+[Business Impact]', 5));
    if (exp.length > 0 && s < 20) s += Math.min(20 - s, 7);
    return R.cat('Work Experience', Math.min(s, 20), 20, sg);
  }

  function achievements(exp) {
    var qa = ATSEngine.checkQuantifiedAchievements(R.field(exp, 'responsibilities'));
    return R.cat('Quantified Achievements', Math.min(qa.score, 15), 15, qa.suggestions);
  }

  function certifications(d) {
    var sg = [];
    var s = R.tiered((d.certifications || []).length, [[3, 8], [2, 6], [1, 3]], sg,
      S('warning', 'Senior roles benefit: AWS SA/AI, GCP Pro ML, CKA, FinOps, or PMP', 8));
    return R.cat('Certifications', s, 8, sg);
  }

  function publicationsAndProjects(d) {
    var sg = [];
    var s = R.tiered((d.publications || []).length, [[2, 4], [1, 2]], sg,
      S('info', 'Technical articles, conference talks, or blog posts signal thought leadership', 4));
    s += R.check((d.projects || []).length >= 1, 3, sg,
      S('info', 'Open-source contributions or AI/platform side projects boost credibility', 3));
    return R.cat('Publications & Projects', Math.min(s, 7), 7, sg);
  }

  function education(d) {
    var edu = R.firstEducation(d),
      sg = [];
    var s = R.check(edu.degree, 3, sg, S('warning', 'Include degree type and field of study', 3));
    s += R.check(R.hasSchool(edu), 2, sg, S('info', 'Add university name', 2));
    return R.cat('Education', Math.min(s, 5), 5, sg);
  }

  var TIPS = [
    '💡 Every bullet: CAR method — Challenge → Action → Result with specific metrics',
    '💡 Mirror exact 2026 JD keywords (e.g. LLMOps, OpenTelemetry, FinOps) in Summary & Skills',
    '💡 Show career progression — titles and scope should demonstrate growth',
    '💡 Add Credly verification links to all certifications for ATS validation',
  ];

  function analyze(d) {
    var sum = d.summary || '',
      exp = d.experience || [];
    var expText = R.field(exp, 'responsibilities').join('\n');
    var vr = ATSEngine.checkActionVerbs(R.field(exp, 'responsibilities')),
      kw = ATSEngine.checkKeywordDensity(d, 'tech');
    var cats = [
      R.contactCat(d, 'Contact & Online Presence', 10, 0.35, 0.65),
      summary(sum),
      workExperience(exp, expText),
      achievements(exp),
      R.skillsCat(d, 'Skills Alignment', 15, 1.5),
      certifications(d),
      publicationsAndProjects(d),
      R.cat('Keywords & Action Verbs', Math.min(Math.round(vr.score * 0.6 + kw.score * 0.4), 10), 10,
        vr.suggestions.concat(kw.suggestions)),
      education(d),
    ];
    return R.build(cats, ATSEngine.checkWritingHygiene([sum, expText]).suggestions, TIPS, 10);
  }

  return { analyze: analyze };
})();
