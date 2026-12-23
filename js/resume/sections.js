/* ════ RESUME BUILDER: SKILLS, CERTIFICATIONS, PUBLICATIONS ════ */
(function () {
  var esc = RB.esc;

  RB.skills = function (d) {
    var s = d.skills;
    if (typeof s === 'string') return '<p class="skills-plain">' + esc(s) + '</p>';
    var h = Object.keys(s).map(function (k) {
      var v = s[k];
      var sv = Array.isArray(v) ? v.join(', ') : v;
      return v && sv.trim() ? '<strong>' + esc(k) + ':</strong> ' + esc(sv) + '<br>' : '';
    }).join('');
    return '<div class="skills-plain">' + h + '</div>';
  };

  RB.certs = function (list) {
    return list.map(function (x) {
      var lk = x.url ? '&nbsp;' + RB.anchor('cert-link', x.url, 'https://', '[Verify ↗]') : '';
      return '<div class="cert-entry"><span><span class="cert-name">' + esc(x.name) +
        '</span> — <span class="cert-issuer">' + esc(x.issuer || '') + '</span>' + lk +
        '</span><span class="cert-right"><span class="cert-issuer">' + esc(x.date || x.year || '') +
        '</span></span></div>';
    }).join('');
  };

  RB.pubs = function (list) {
    return list.map(function (x) {
      var lk = RB.anchor('pub-link', x.url, 'https://', '[Read ↗]');
      return '<div class="pub-entry"><div><span class="pub-title">' + esc(x.title) + '</span> ' + lk +
        '</div><div class="pub-venue">' + esc(x.venue || x.platform || '') +
        (x.date ? ' &bull; ' + esc(x.date) : '') + '</div></div>';
    }).join('');
  };
})();
