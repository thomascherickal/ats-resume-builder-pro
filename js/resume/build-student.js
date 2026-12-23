/* ════ RESUME BUILDER: INTERNSHIP AND FRESHER LAYOUTS ════ */
(function () {
  var esc = RB.esc;

  function internshipEdu(edu) {
    return RB.sec('Education', '<div class="edu-entry"><div class="entry-header"><div class="entry-title-block">' +
      '<div class="edu-degree">' + esc(edu.degree || '') + ' in ' + esc(edu.major || '') +
      '</div><div class="edu-school">' + RB.school(edu) + '</div>' + RB.coursework(edu) +
      '</div><div class="entry-meta"><div>' + esc(edu.gradYear || '') + '</div>' +
      (edu.gpa ? '<div>GPA: ' + esc(edu.gpa) + '</div>' : '') + '</div></div></div>');
  }

  RB.buildInternship = function (d) {
    var title = 'Seeking Internship' + (d.targetRole ? ' — ' + esc(d.targetRole) : '');
    return RB.header('internship', d, title) + internshipEdu(RB.firstEdu(d)) +
      RB.skillsSec('Technical Skills', d) +
      RB.listSec('Projects', d.projects, RB.projects) +
      RB.expSec('Experience', d, 'internship') +
      RB.listSec('Certifications', d.certifications, RB.certs) +
      RB.textSec('Extracurricular Activities', d.extracurriculars) +
      RB.textSec('Awards', d.awards) + RB.footer(d, 'Internship Resume');
  };

  function fresherEdu(edu) {
    return RB.sec('Education', '<div class="edu-entry"><div class="edu-degree">' + esc(edu.degree || '') +
      ' in ' + esc(edu.major || '') + '</div><div class="edu-school">' + RB.school(edu) + '</div>' +
      RB.coursework(edu) + (edu.gpa ? '<div class="edu-details">GPA: ' + esc(edu.gpa) + '</div>' : '') +
      '<div class="edu-details">' + esc(edu.gradYear || '') + '</div></div>');
  }

  RB.buildFresher = function (d) {
    var title = esc(d.targetRole || 'Software Engineer') +
      (d.targetIndustry ? ' | ' + esc(d.targetIndustry) : '');
    return RB.header('fresher', d, title) + RB.textSec('Professional Summary', d.summary) +
      RB.skillsSec('Technical Skills', d) + fresherEdu(RB.firstEdu(d)) +
      RB.listSec('Projects & Portfolio', d.projects, RB.projects) +
      RB.expSec('Internship Experience', d, 'fresher') +
      RB.listSec('Certifications', d.certifications, RB.certs) +
      RB.listSec('Publications & Blog Posts', d.publications, RB.pubs) +
      RB.textSec('Awards', d.awards) + RB.footer(d, 'Fresher Resume');
  };
})();
