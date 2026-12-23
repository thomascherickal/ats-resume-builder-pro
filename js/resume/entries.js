/* ════ RESUME BUILDER: PROJECT AND EXPERIENCE ENTRIES ════ */
(function () {
  var esc = RB.esc;

  RB.projects = function (list) {
    return list.map(function (p) {
      var links = [
        RB.anchor('project-link', p.github, 'https://github.com/', 'GitHub ↗'),
        RB.anchor('project-link', p.demo, 'https://', 'Demo ↗'),
        RB.anchor('project-link', p.blog, 'https://', 'Article ↗'),
      ].filter(Boolean).join(' ');
      return '<div class="project-entry"><div class="project-header"><span class="project-name">' +
        esc(p.name) + (p.tech ? ' <span class="project-tech">(' + esc(p.tech) + ')</span>' : '') +
        '</span><div class="project-links">' + links + '</div></div><div class="project-desc">' +
        esc(p.description || '') + '</div></div>';
    }).join('');
  };

  function teamLine(e) {
    if (!e.teamSize && !e.plScope) return '';
    return '<div class="edu-details">' + (e.teamSize ? 'Team: ' + esc(e.teamSize) : '') +
      (e.plScope ? ' &bull; P&L: ' + esc(e.plScope) : '') + '</div>';
  }

  RB.expEntry = function (e, t) {
    var exec = t === 'executive';
    var body = exec ? '<div class="executive-highlight">' + RB.bullets(e.responsibilities) + '</div>'
      : RB.bullets(e.responsibilities);
    return '<div class="resume-entry"><div class="entry-header"><div class="entry-title-block">' +
      '<div class="entry-role">' + esc(e.role) + '</div><div class="entry-company">' + esc(e.company) +
      '</div>' + (e.companyDesc ? '<div class="pub-venue">' + esc(e.companyDesc) + '</div>' : '') +
      (exec ? teamLine(e) : '') + '</div><div class="entry-meta"><div>' + esc(e.startDate || '') +
      (e.endDate ? ' – ' + esc(e.endDate) : '') + '</div><div class="entry-location">' +
      esc(e.location || '') + '</div></div></div>' + body +
      (e.projectUrl ? '<a class="entry-link" href="' + esc(e.projectUrl) + '" target="_blank">Project ↗</a>' : '') +
      '</div>';
  };
})();
