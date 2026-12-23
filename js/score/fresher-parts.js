/* ════ FRESHER ATS CATEGORY SCORERS ════ */
var FresherParts = (function () {
  var R = ATSReport,
    S = R.S;

  function experience(d) {
    var n = (d.experience || []).length,
      sg = [],
      s = 0;
    if (n >= 2) s = 12;
    else if (n === 1) {
      s = 7;
      sg.push(S('info', 'More internship or open-source experience boosts your profile', 5));
    } else sg.push(S('critical', 'No internship — list freelance, open-source, or volunteer tech roles', 12));
    return R.cat('Internship Experience', s, 12, sg);
  }

  function certifications(d) {
    var sg = [];
    var s = R.tiered((d.certifications || []).length, [[3, 8], [2, 6], [1, 3]], sg,
      S('warning', 'Add 2-3 verified certs: AWS, GCP, DeepLearning.AI, Meta, Coursera', 8));
    return R.cat('Certifications', s, 8, sg);
  }

  function publications(d) {
    var sg = [];
    var s = R.tiered((d.publications || []).length, [[2, 5], [1, 3]], sg,
      S('info', 'Technical blog posts on Substack/Medium/Dev.to differentiate freshers', 5));
    return R.cat('Publications & Blog', s, 5, sg);
  }

  return { experience: experience, certifications: certifications, publications: publications };
})();
