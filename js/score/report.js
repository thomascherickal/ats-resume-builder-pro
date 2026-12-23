/* ════ SHARED HELPERS FOR THE FOUR ATS SCORING ENGINES ════ */
var ATSReport = (function () {
  /** A suggestion shown to the user. */
  function S(type, text, points) {
    return { type: type, text: text, points: points };
  }

  /** A scored category. */
  function cat(name, score, max, suggestions) {
    return { name: name, score: score, max: max, suggestions: suggestions };
  }

  /** `pts` when the condition holds; otherwise records the `miss` suggestion and gives 0. */
  function check(cond, pts, sg, miss) {
    if (cond) return pts;
    sg.push(miss);
    return 0;
  }

  /** Score of the first tier [minimum, score] that `n` reaches; `miss` is recorded when none is. */
  function tiered(n, tiers, sg, miss) {
    for (var i = 0; i < tiers.length; i++) if (n >= tiers[i][0]) return tiers[i][1];
    if (miss) sg.push(miss);
    return 0;
  }

  var field = function (list, name) {
    return (list || []).map(function (e) {
      return e[name] || '';
    });
  };
  var wordCount = function (s) {
    return s.split(/\s+/).filter(Boolean).length;
  };
  var firstEducation = function (d) {
    return (d.education || [])[0] || {};
  };
  var hasSchool = function (edu) {
    return edu.school || edu.university;
  };

  /** Contact and online-presence category, weighted per engine. */
  function contactCat(d, name, max, wContact, wPresence) {
    var cr = ATSEngine.checkContactInfo(d),
      pr = ATSEngine.checkOnlinePresence(d);
    var score = Math.min(Math.round(cr.score * wContact + pr.score * wPresence), max);
    return cat(name, score, max, cr.suggestions.concat(pr.suggestions));
  }

  /** Skills category from the shared skills check, scaled by `weight`. */
  function skillsCat(d, name, max, weight) {
    var sr = ATSEngine.checkSkillsSection(d);
    return cat(name, Math.min(Math.round(sr.score * weight), max), max, sr.suggestions);
  }

  /** Combines the categories and the writing-hygiene suggestions into the final report. */
  function build(cats, hygiene, tips, limit) {
    var total = 0,
      all = [];
    cats.forEach(function (c) {
      total += c.score;
      all = all.concat(c.suggestions);
    });
    all = all.concat(hygiene);
    total = Math.min(Math.max(Math.round(total), 0), 100);
    var gi = ATSEngine.getGrade(total);
    return {
      score: total,
      grade: gi.grade,
      gradeColor: gi.color,
      categories: cats,
      suggestions: all
        .filter(function (s) {
          return s.type !== 'good';
        })
        .slice(0, limit),
      goodItems: all.filter(function (s) {
        return s.type === 'good';
      }),
      expertTips: tips.map(function (text) {
        return { type: 'info', text: text };
      }),
    };
  }

  return {
    S: S, cat: cat, check: check, tiered: tiered, field: field, wordCount: wordCount,
    firstEducation: firstEducation, hasSchool: hasSchool, contactCat: contactCat,
    skillsCat: skillsCat, build: build,
  };
})();
