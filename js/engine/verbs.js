/* ════ ACTION VERB CHECK ════ */
(function () {
  var VERBS = [
    'achieved', 'analyzed', 'architected', 'automated', 'benchmarked', 'built', 'collaborated',
    'completed', 'consolidated', 'containerized', 'coordinated', 'created', 'delivered',
    'deployed', 'designed', 'developed', 'documented', 'drove', 'engineered', 'enhanced',
    'established', 'evaluated', 'executed', 'facilitated', 'fine-tuned', 'formulated',
    'generated', 'governed', 'grounded', 'implemented', 'improved', 'increased', 'initiated',
    'instrumented', 'integrated', 'launched', 'led', 'maintained', 'managed', 'mentored',
    'migrated', 'modernized', 'monetized', 'monitored', 'negotiated', 'optimized',
    'orchestrated', 'pioneered', 'planned', 'presented', 'produced', 'provisioned', 'published',
    'reduced', 'refactored', 'remediated', 'researched', 'resolved', 'reviewed', 'scaled',
    'secured', 'shipped', 'spearheaded', 'streamlined', 'supervised', 'tested', 'trained',
    'transformed', 'upgraded', 'utilized', 'validated',
  ];

  ATSEngine.checkActionVerbs = function (t) {
    var all = (Array.isArray(t) ? t.join(' ') : t || '').toLowerCase();
    var found = VERBS.filter(function (v) {
      return new RegExp('\\b' + v.replace('-', '\\-') + '\\b', 'i').test(all);
    });
    var n = found.length,
      s = n >= 8 ? 10 : n >= 5 ? 7 : n >= 3 ? 5 : n >= 1 ? 2 : 0;
    var S = ATSReport.S,
      sg = [];
    if (n < 5) {
      var rest = VERBS.filter(function (v) {
        return found.indexOf(v) === -1;
      }).slice(0, 5);
      sg.push(S(n < 3 ? 'critical' : 'warning', 'Use stronger 2026 action verbs. Try: ' + rest.join(', '), 10 - s));
    } else sg.push(S('good', 'Strong action verb usage (' + n + ' distinct verbs)', s));
    return { score: s, max: 10, suggestions: sg, found: found };
  };
})();
