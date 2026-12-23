/* ════ CONTACT INFO & ONLINE PRESENCE CHECKS ════ */
(function () {
  var S = ATSReport.S,
    long = function (v) {
      return v && v.length > 5;
    };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function score(rules, d, cap) {
    var s = 0,
      sg = [];
    rules.forEach(function (r) {
      if (r[0](d)) s += r[1];
      else sg.push(S(r[2], r[3], r[1]));
    });
    return { score: Math.min(s, cap), max: cap, suggestions: sg };
  }

  var CONTACT = [
    [function (d) { return d.name && d.name.trim().length > 2; }, 5, 'critical', 'Full name is required'],
    [function (d) { return d.email && EMAIL.test(d.email); }, 5, 'critical', 'Valid email address is required'],
    [function (d) { return d.phone && d.phone.replace(/\D/g, '').length >= 10; }, 3, 'warning',
      'Add a phone number (10+ digits)'],
    [function (d) { return d.location || d.city; }, 2, 'info', 'Add city/location for local & hybrid ATS filters'],
    [function (d) { return long(d.linkedin); }, 3, 'warning', 'LinkedIn URL boosts recruiter trust & ATS verification'],
    [function (d) { return long(d.github); }, 2, 'info', 'GitHub profile shows technical credibility'],
  ];

  var PRESENCE = [
    [function (d) { return long(d.linkedin); }, 3, 'warning', 'Add LinkedIn profile URL'],
    [function (d) { return long(d.github); }, 3, 'info', 'Add GitHub profile for technical roles'],
    [function (d) { return long(d.portfolio); }, 2, 'info', 'Portfolio / live demo site increases callback rate'],
    [function (d) { return long(d.blog); }, 2, 'info', 'Technical blog / Substack / Dev.to shows domain depth'],
  ];

  ATSEngine.checkContactInfo = function (d) {
    return score(CONTACT, d, 20);
  };
  ATSEngine.checkOnlinePresence = function (d) {
    return score(PRESENCE, d, 10);
  };
})();
