/* ════ FORM FIELD MAP: one table drives populateForm and collectData ════
   top:    [dataKey, idSuffix?, aliasKey?]  (idSuffix defaults to dataKey)
   skills: [SkillName, idSuffix]            education: rows of {key: idSuffix} */
var FORM_FIELDS = {
  internship: {
    prefix: 'int',
    top: [['name'], ['targetRole'], ['email'], ['phone'], ['location'], ['linkedin'], ['github'],
      ['portfolio'], ['$edu'], ['$skills'], ['extracurriculars'], ['awards']],
    edu: [{ university: 'edu-university', degree: 'edu-degree', major: 'edu-major',
      gradYear: 'edu-gradYear', gpa: 'edu-gpa', coursework: 'edu-coursework' }],
    skills: [['Languages', 'skills-languages'], ['Frameworks', 'skills-frameworks'],
      ['Tools', 'skills-tools'], ['Databases', 'skills-databases']],
  },
  fresher: {
    prefix: 'fre',
    top: [['name'], ['targetRole'], ['targetIndustry'], ['email'], ['phone'], ['location'], ['linkedin'],
      ['github'], ['portfolio'], ['blog'], ['summary'], ['$edu'], ['$skills'], ['awards']],
    edu: [{ university: 'edu-university', degree: 'edu-degree', major: 'edu-major',
      gradYear: 'edu-gradYear', gpa: 'edu-gpa', coursework: 'edu-coursework' }],
    skills: [['Languages', 'skills-languages'], ['Frameworks', 'skills-frameworks'],
      ['Cloud', 'skills-cloud'], ['Tools', 'skills-tools'], ['Soft', 'skills-soft']],
  },
  professional: {
    prefix: 'pro',
    top: [['name'], ['currentTitle'], ['targetRole'], ['email'], ['phone'], ['location'], ['linkedin'],
      ['github'], ['portfolio'], ['blog'], ['twitter'], ['summary'], ['$edu'], ['$skills'], ['awards']],
    edu: [{ degree: 'edu-degree', university: 'edu-university', gradYear: 'edu-gradYear' }],
    skills: [['Languages', 'skills-languages'], ['Frameworks', 'skills-frameworks'],
      ['Cloud', 'skills-cloud'], ['Data', 'skills-data'], ['Practices', 'skills-practices']],
  },
  executive: {
    prefix: 'exe',
    top: [['name'], ['currentTitle', 'currentTitle', 'executiveTitle'], ['email'], ['phone'], ['location'],
      ['linkedin'], ['blog'], ['twitter'], ['github'], ['companyUrl'], ['summary'], ['competencies'],
      ['boardRoles'], ['awards'], ['$edu'], ['$skills']],
    edu: [{ degree: 'edu-degree1', university: 'edu-school1', year: 'edu-year1' },
      { degree: 'edu-degree2', university: 'edu-school2', year: 'edu-year2' }],
    skills: [['Leadership', 'skills-leadership'], ['Technical', 'skills-technical'],
      ['Operations', 'skills-ops']],
    eduFilter: true,
  },
};
