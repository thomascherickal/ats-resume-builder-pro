/* ════ EXECUTIVE ATS CATEGORY SCORERS ════ */
var ExecParts = (function () {
  var R = ATSReport,
    S = R.S,
    EK = EXEC_KEYWORDS;
  var has = function (text, k) {
    return text.indexOf(k) !== -1;
  };
  var toList = function (v, sep) {
    if (typeof v !== 'string') return v;
    return v.split(sep).map(function (c) {
      return sep === ',' ? c.trim() : c;
    }).filter(Boolean);
  };


  function summary(sum) {
    var w = R.wordCount(sum),
      sg = [],
      s = 0;
    var kw = EK.filter(function (k) {
      return has(sum.toLowerCase(), k);
    }).length;
    if (w >= 50 && w <= 120) {
      s = kw >= 4 ? 10 : kw >= 2 ? 8 : 7;
      if (kw < 3) sg.push(S('warning',
        'Embed 5+ executive keywords (P&L, AI transformation, FinOps, EBITDA) in summary', 4));
    } else if (w >= 25) {
      s = 5;
      sg.push(S('warning', 'Expand executive summary to 50-120 words with career scope and unique value', 5));
    } else if (w > 0) {
      s = 2;
      sg.push(S('critical',
        'Summary too brief. Include: career scope, P&L scale, leadership breadth, strategic focus', 10));
    } else sg.push(S('critical', 'Executive summary missing — critical for C-Suite ATS and executive search', 12));
    if (sum && !/\$|\d+[KMB]|\d+%/.test(sum) && s > 0)
      sg.push(S('critical', 'Put a financial metric in your summary: "$500M P&L" or "2x ARR growth"', 3));
    return R.cat('Executive Summary', Math.min(s, 12), 12, sg);
  }

  function competencies(d) {
    var list = toList(d.competencies || d.coreCompetencies || '', ','),
      sg = [];
    var s = R.tiered(list.length, [[12, 10], [8, 7], [4, 4], [1, 2]], sg,
      S('critical', 'Core Competencies section is essential — 12-18 keyword phrases mirroring JD language', 10));
    return R.cat('Core Competencies', s, 10, sg);
  }

  function board(d) {
    var list = toList(d.boardRoles || '', '\n'),
      sg = [];
    var s = R.tiered(list.length, [[2, 10], [1, 6]], sg,
      S('info', 'Board/advisory roles: even non-profit or startup boards signal executive gravitas', 10));
    return R.cat('Board & Advisory Roles', s, 10, sg);
  }

  function publications(d) {
    var sg = [];
    var s = R.tiered((d.publications || []).length, [[3, 8], [2, 5], [1, 3]], sg,
      S('info', 'Executives need: keynote talks, Forbes/HBR articles, podcast appearances, patents', 8));
    return R.cat('Publications & Speaking', s, 8, sg);
  }

  function education(edu) {
    var sg = [],
      s = 2;
    if (edu.length >= 2) s = 7;
    else if (edu.length === 1) s = /mba|master|executive|phd/i.test(edu[0].degree || '') ? 5 : 2;
    else {
      s = 0;
      sg.push(S('warning', 'Education section required — executive ATS checks credentials', 7));
    }
    return R.cat('Education & Executive Programs', s, 7, sg);
  }

  function keywords(all) {
    var found = EK.filter(function (k) {
      return has(all, k);
    }).length / EK.length;
    var sg = [];
    var s = found >= 0.45 ? 10 : found >= 0.3 ? 7 : found >= 0.18 ? 4 : 1;
    if (found < 0.35) {
      var missing = EK.filter(function (k) {
        return !has(all, k);
      }).slice(0, 5);
      sg.push(S('warning', 'Add 2026 executive keywords: ' + missing.join(', '), 10 - s));
    }
    return R.cat('Executive Keyword Density', s, 10, sg);
  }

  return {
    summary: summary, competencies: competencies, board: board,
    publications: publications, education: education, keywords: keywords,
  };
})();
