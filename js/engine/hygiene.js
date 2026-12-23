/* ════ WRITING HYGIENE CHECK ════ */
(function () {
  var S = ATSReport.S;

  ATSEngine.checkWritingHygiene = function (texts) {
    var all = Array.isArray(texts) ? texts.join('\n') : texts || '';
    var sg = [];
    if (!all.trim()) return { suggestions: sg, hasPronouns: false, longBullets: 0 };
    var hasPronouns = /\b(i|me|my|myself|we|our|ours)\b/i.test(all);
    if (hasPronouns)
      sg.push(S('warning',
        'Avoid first-person pronouns ("I", "my", "we") in bullets & summary — start directly with action verbs', 0));
    var longBullets = all.split('\n').filter(function (l) {
      return l.trim().length > 220;
    }).length;
    if (longBullets > 0)
      sg.push(S('info', longBullets + ' bullet(s) exceed 220 chars — split into crisp 1–2 line CAR bullets ' +
        'for faster ATS & recruiter scan', 0));
    return { suggestions: sg, hasPronouns: hasPronouns, longBullets: longBullets };
  };
})();
