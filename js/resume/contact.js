/* ════ RESUME BUILDER: CONTACT LINE ════ */
RB.contact = (function () {
  var esc = RB.esc,
    item = 'resume-contact-item';
  var span = function (v) {
    return '<span class="' + item + '">' + esc(v) + '</span>';
  };
  var link = function (v, prefix, label) {
    return '<a class="' + item + '" href="' + RB.href(v, prefix, true) + '" target="_blank">' + label + '</a>';
  };

  return function (d) {
    var p = [];
    if (d.email) p.push('<a class="' + item + '" href="mailto:' + esc(d.email) + '">' + esc(d.email) + '</a>');
    if (d.phone) p.push(span(d.phone));
    if (d.location || d.city) p.push(span(d.location || d.city));
    if (d.linkedin) p.push(link(d.linkedin, 'https://linkedin.com/in/', 'LinkedIn'));
    if (d.github) p.push(link(d.github, 'https://github.com/', 'GitHub'));
    if (d.portfolio) p.push(link(d.portfolio, 'https://', 'Portfolio'));
    if (d.blog) p.push(link(d.blog, 'https://', 'Blog'));
    if (d.twitter)
      p.push('<a class="' + item + '" href="https://x.com/' + esc(d.twitter.replace('@', '')) +
        '" target="_blank">X</a>');
    return p.join('<span class="contact-sep"></span>');
  };
})();
