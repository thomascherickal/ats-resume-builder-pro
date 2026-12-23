/* ════ PDF EXPORT (print dialog in a new window) ════ */
var PDFExport = (function () {
  function exportPDF(html, type, name, theme) {
    var isDark = theme === 'dark';
    var w = window.open('', '_blank', 'width=900,height=700,scrollbars=yes');
    if (!w) {
      alert('Please allow popups for PDF export.');
      return;
    }
    var t = name + ' — ATS Optimized' + (isDark ? ' (Dark Mode)' : ' (Light Mode)');
    var docHtml = isDark ? html.replace('class="resume-doc ', 'class="resume-doc dark-mode ') : html;
    w.document.write(
      '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + t + '</title><style>' +
        PDF_STYLE_LIGHT + PDF_STYLE_DARK + '</style></head><body class="' + (isDark ? 'dark-mode' : '') +
        '"><div style="max-width:820px;margin:0 auto;padding:20px 24px;">' + docHtml +
        '</div><script>window.addEventListener("load",function(){setTimeout(function(){window.print();},800);});<\/script></body></html>',
    );
    w.document.close();
  }
  return { exportPDF: exportPDF };
})();
