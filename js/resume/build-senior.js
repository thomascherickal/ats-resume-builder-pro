/* ════ RESUME BUILDER: PROFESSIONAL AND EXECUTIVE LAYOUTS ════ */
(function () {
  var esc = RB.esc;

  function eduEntry(degree, edu, year) {
    return '<div class="edu-entry"><div class="edu-degree">' + esc(degree) + '</div><div class="edu-school">' +
      RB.school(edu) + '</div><div class="edu-details">' + esc(year || '') + '</div></div>';
  }

  RB.buildProfessional = function (d) {
    var edu = RB.firstEdu(d);
    return RB.header('professional', d, esc(d.currentTitle || d.targetRole || 'Senior Engineer')) +
      RB.textSec('Professional Summary', d.summary) +
      RB.expSec('Professional Experience', d, 'professional') +
      RB.skillsSec('Core Skills & Technologies', d) +
      RB.listSec('Key Projects & Open Source', d.projects, RB.projects) +
      RB.listSec('Certifications', d.certifications, RB.certs) +
      RB.listSec('Publications, Talks & Blog Posts', d.publications, RB.pubs) +
      RB.sec('Education', eduEntry(edu.degree || '', edu, edu.gradYear)) +
      RB.textSec('Awards', d.awards) + RB.footer(d, 'Professional Resume');
  };

  var asList = function (v, split) {
    return typeof (v || '') !== 'string' ? v : split(v || '');
  };

  function competencies(d) {
    var list = asList(d.competencies, function (s) {
      return s.split(',').map(function (c) {
        return c.trim();
      }).filter(Boolean);
    });
    return RB.listSec('Core Competencies', list, function (l) {
      return '<div class="competencies-grid">' + l.map(function (c) {
        return '<div class="competency-item">' + esc(c) + '</div>';
      }).join('') + '</div>';
    });
  }

  function boardRoles(d) {
    var list = asList(d.boardRoles, function (s) {
      return s.split('\n').filter(Boolean);
    });
    return RB.listSec('Board & Advisory Roles', list, function (l) {
      return l.map(function (b) {
        return '<div class="board-entry"><div class="board-role">' + esc(b) + '</div></div>';
      }).join('');
    });
  }

  function education(d) {
    var e1 = (d.education || [])[0] || {},
      e2 = (d.education || [])[1] || {};
    if (!e1.degree && !e1.university) return '';
    return RB.sec('Education', eduEntry(e1.degree || '', e1, e1.year) +
      (e2.degree ? eduEntry(e2.degree, e2, e2.year) : ''));
  }

  RB.buildExecutive = function (d) {
    var head = esc(d.currentTitle || d.executiveTitle || 'Chief Executive Officer');
    return RB.header('executive', d, head) + RB.textSec('Executive Summary', d.summary) +
      competencies(d) + RB.expSec('Executive Experience', d, 'executive') + boardRoles(d) +
      RB.skillsSec('Leadership & Technical Skills', d) +
      RB.listSec('Publications, Speaking & Media', d.publications, RB.pubs) + education(d) +
      RB.listSec('Certifications & Affiliations', d.certifications, RB.certs) +
      RB.textSec('Awards & Recognition', d.awards) +
      RB.footer(d, esc(d.currentTitle || 'Executive') + ' Resume');
  };
})();
