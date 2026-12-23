/* ════ RESUME BUILDER: PUBLIC API ════ */
var ResumeBuilder = (function () {
  var LAYOUTS = {
    internship: RB.buildInternship,
    fresher: RB.buildFresher,
    professional: RB.buildProfessional,
    executive: RB.buildExecutive,
  };

  function build(type, data) {
    var layout = Object.prototype.hasOwnProperty.call(LAYOUTS, type) && LAYOUTS[type];
    return layout ? layout(data) : '';
  }

  return { build: build };
})();
