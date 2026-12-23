/* ════ RESUME BUILDER: DOCUMENT FRAME AND SECTION HELPERS ════ */
(function () {
  var esc = RB.esc;
  var SEC = '<div class="resume-section"><div class="resume-section-title">';

  RB.sec = function (title, inner) {
    return SEC + title + '</div>' + inner + '</div>';
  };
  RB.textSec = function (title, text) {
    return text ? RB.sec(title, '<p class="resume-summary">' + esc(text) + '</p>') : '';
  };
  RB.skillsSec = function (title, d) {
    return d.skills ? RB.sec(title, RB.skills(d)) : '';
  };
  RB.listSec = function (title, list, render) {
    return (list || []).length ? RB.sec(title, render(list)) : '';
  };
  RB.expSec = function (title, d, type) {
    return RB.listSec(title, d.experience, function (list) {
      return list.map(function (e) {
        return RB.expEntry(e, type);
      }).join('');
    });
  };

  RB.header = function (cls, d, titleHtml) {
    return '<div class="resume-doc ' + cls + '"><div class="resume-header"><div class="resume-name">' +
      esc(d.name || 'Your Name') + '</div><div class="resume-title">' + titleHtml +
      '</div><div class="resume-contact">' + RB.contact(d) + '</div></div>';
  };
  RB.footer = function (d, label) {
    return '<div class="resume-footer"><span>' + esc(d.name || '') + '</span><span>' + label +
      '</span></div></div>';
  };

  RB.firstEdu = function (d) {
    return (d.education || [])[0] || {};
  };
  RB.school = function (e) {
    return esc(e.university || e.school || '');
  };
  RB.coursework = function (e) {
    return e.coursework
      ? '<div class="edu-coursework"><strong>Relevant Coursework:</strong> ' + esc(e.coursework) + '</div>'
      : '';
  };
})();
