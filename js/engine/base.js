/* ════ ATS ENGINE BASE (NOV 2026): namespace, grading, shared helpers ════ */
var ATSEngine = (function () {
  var GRADES = [
    [90, 'ATS Champion', '#00e5a0'],
    [80, 'Highly Optimized', '#7ce87c'],
    [70, 'Well Optimized', '#a8e063'],
    [60, 'Needs Improvement', '#ffb020'],
    [45, 'At Risk', '#ff7043'],
    [-Infinity, 'ATS Unfriendly', '#ff4560'],
  ];
  var COLORS = [[80, '#00e5a0'], [65, '#7ce87c'], [50, '#ffb020'], [-Infinity, '#ff4560']];

  function getGrade(score) {
    var g = GRADES.filter(function (x) {
      return score >= x[0];
    })[0];
    return { grade: g[1], color: g[2] };
  }

  function getScoreColor(score) {
    return COLORS.filter(function (x) {
      return score >= x[0];
    })[0][1];
  }

  function flattenResumeText(d) {
    try {
      return JSON.stringify(d || '').toLowerCase();
    } catch (e) {
      return '';
    }
  }

  return { getGrade: getGrade, getScoreColor: getScoreColor, flattenResumeText: flattenResumeText };
})();
