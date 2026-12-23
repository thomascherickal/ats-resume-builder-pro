/* ════ RESUME BUILDER: SHARED HTML HELPERS (namespace RB) ════ */
var RB = (function () {
  var ESC = [[/&/g, '&amp;'], [/</g, '&lt;'], [/>/g, '&gt;'], [/"/g, '&quot;']];

  function esc(s) {
    if (!s) return '';
    return ESC.reduce(function (t, r) {
      return t.replace(r[0], r[1]);
    }, String(s));
  }

  /** `u` unchanged when it starts with http, else `prefix + u`; escaped when `safe`. */
  function href(u, prefix, safe) {
    var e = safe ? esc : String;
    return u.startsWith('http') ? e(u) : prefix + e(u);
  }

  /** An anchor of the given class, or '' when there is no url. */
  function anchor(cls, url, prefix, label) {
    if (!url) return '';
    return '<a class="' + cls + '" href="' + href(url, prefix) + '" target="_blank">' + label + '</a>';
  }

  function bullets(t) {
    if (!t) return '';
    var lines = t.split('\n').map(function (l) {
      return l.replace(/^[-•*]\s*/, '').trim();
    }).filter(Boolean);
    if (!lines.length) return '';
    return '<ul class="entry-bullets">' + lines.map(function (l) {
      return '<li>' + esc(l) + '</li>';
    }).join('') + '</ul>';
  }

  return { esc: esc, href: href, anchor: anchor, bullets: bullets };
})();
