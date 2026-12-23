/* ════ ENTRY CARD SPECS: fields of each repeatable card, rendered by renderEntry ════
   [dataField, labelHtml, placeholder, kind] kind: 'url' | 'area:rows' | omitted (text) */
var ENTRY_SPECS = {
  experience: {
    label: 'ROLE',
    fields: [
      ['role', 'Job Title', 'e.g. AI / Software Engineer'],
      ['company', 'Company', 'e.g. Infosys'],
      ['startDate', 'Start Date', 'e.g. Jun 2024'],
      ['endDate', 'End Date', 'Present'],
      ['location', 'Location', 'e.g. Remote / Chennai'],
      ['teamSize', 'Team Size', 'e.g. 200-person org', 'text', 'executive'],
      ['plScope', 'P&amp;L Scope', 'e.g. $50M budget', 'text', 'executive'],
      ['companyDesc', 'Company Description', 'e.g. $2B AI SaaS company', 'text', 'executive'],
      ['responsibilities', 'Responsibilities &amp; Achievements <span class="optional">(one per line, ' +
        'use action verbs + metrics)</span>', '• Architected agentic RAG pipeline, cutting p95 latency by 48%' +
        '&#10;• Scaled CI/CD &amp; OpenTelemetry observability for 10M+ daily requests&#10;• Mentored team ' +
        'of 8 engineers', 'area:4'],
      ['projectUrl', 'Project Link', 'https://github.com/...', 'url', 'professional'],
    ],
  },
  project: {
    label: 'PROJECT',
    fields: [
      ['name', 'Project Name <span class="required">*</span>', 'e.g. AgenticOps MCP Assistant'],
      ['tech', 'Tech Stack', 'e.g. Python, TypeScript, Next.js, LangGraph, pgvector'],
      ['github', 'GitHub URL <span class="optional">(+ATS pts)</span>', 'github.com/user/repo', 'url'],
      ['demo', 'Live Demo URL <span class="optional">(+ATS pts)</span>', 'https://yourapp.vercel.app', 'url'],
      ['blog', 'Blog / Article URL', 'medium.com/@you/article', 'url'],
      ['description', 'Description <span class="optional">(include metrics)</span>', 'Built multi-agent ' +
        'RAG workflow with 95% eval accuracy. Served 800+ MAU on Cloud Run, reducing manual triage by 80%.',
      'area:3'],
    ],
  },
  certification: {
    label: 'CERTIFICATION',
    fields: [
      ['name', 'Certification Name <span class="required">*</span>',
        'e.g. AWS Certified AI Practitioner / Solutions Architect'],
      ['issuer', 'Issuing Body', 'e.g. Amazon Web Services'],
      ['date', 'Date', 'e.g. Oct 2026'],
      ['url', 'Verification URL <span class="optional">(+ATS pts)</span>', 'credly.com/badges/...', 'url'],
    ],
  },
  publication: {
    label: 'PUBLICATION / TALK',
    fields: [
      ['title', 'Title <span class="required">*</span>',
        'e.g. Production Agentic Workflows with MCP &amp; OpenTelemetry'],
      ['venue', 'Platform / Venue', 'e.g. Substack, Dev.to, IEEE, AWS re:Invent'],
      ['date', 'Date', 'e.g. Oct 2026'],
      ['url', 'URL <span class="optional">(+ATS pts)</span>', 'https://dev.to/you/article', 'url'],
    ],
  },
};
