export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "QA / Test Manager (Client: VMO2 — Virgin Media O2)",
    company: "Tech Mahindra",
    period: "Apr 2026 – Present",
    location: "Pune, India",
    summary:
      "Test Manager leading the QA team and coordinating testing activities, test data packs, requirements, and execution plans — preparing Master Test Plan, Impact Analysis, and Test Exit Report across frontend / backend integration.",
    achievements: [
      "Act as Test Manager leading the QA team and coordinating testing activities, test data packs, requirements, and execution plans.",
      "Prepare key QA deliverables including Master Test Plan, Impact Analysis, and Test Exit Report.",
      "Coordinate frontend and backend testing for end-to-end integration and connectivity validation.",
      "Collaborate with Project / Programme Managers, BAs, Developers, Solution Architects, and stakeholders through daily stand-ups, PRB meetings, and release planning.",
      "Track and manage defects, risks, dependencies, and overall testing progress — escalate risks to offshore management.",
    ],
    stackGroups: [
      { label: "Governance", items: ["Master Test Plan", "Impact Analysis", "Test Exit Report"] },
      { label: "Tools", items: ["Jira", "Confluence"] },
      { label: "Methodology", items: ["Agile", "PRB", "Release Planning"] },
    ],
  },
  {
    role: "Senior QA Lead (Client: Starhub — Telecom)",
    company: "Tech Mahindra",
    period: "Jul 2023 – Mar 2026",
    summary:
      "Regression test lead for Starhub Telecom — functional, regression, API, mobile, and rollback testing across plan / device purchases, eKYC, and CRM workflows. Automation framework ownership with Tosca, Selenium, and ATF.",
    achievements: [
      "Led regression testing and coordinated the QA team, test packs, test data, and execution plans.",
      "Performed functional, regression, API, mobile, and rollback testing; validated plan / device purchases, eKYC, CRM workflows, and configurations.",
      "Coordinated frontend / backend teams and collaborated with Product Owners, BAs, Developers, and Solution Architects for end-to-end validation.",
      "Participated in Scrum, defect management, release, and CAB activities; developed and maintained automation frameworks, unit tests, ATF, UI, and regression test suites.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Tosca", "Selenium", "ATF"] },
      { label: "Testing", items: ["Functional", "Regression", "API", "Mobile", "Rollback"] },
      { label: "Tools", items: ["Jira", "Confluence"] },
      { label: "Release", items: ["Scrum", "CAB"] },
    ],
  },
  {
    role: "Senior QA Analyst (Client: Telefónica UK / O2 — Telecom)",
    company: "Tech Mahindra",
    period: "Dec 2021 – Jul 2023",
    summary:
      "QA for Telefónica UK / O2 alarm workflows and incident monitoring — Netcool, Splunk, BMC Remedy, PuTTY on UNIX. ORT issue resolution and defect lifecycle ownership.",
    achievements: [
      "Analysed requirements and coordinated with BAs and Test Managers.",
      "Validated alarm workflows and incident status; participated in ORT calls for issue resolution.",
      "Prepared test exit reports, status updates, and communicated project risks and challenges.",
      "Managed defect logging, retesting, tracking, closure, regression testing, and production fixes; maintained issue logs and KT documentation.",
    ],
    stackGroups: [
      { label: "Monitoring", items: ["Netcool", "Splunk"] },
      { label: "Infra", items: ["BMC Remedy", "PuTTY", "UNIX"] },
      { label: "Tools", items: ["Jira"] },
    ],
  },
  {
    role: "Acting Lead — Humana (Healthcare / Insurance); GTRS & RDRS — Morgan Stanley (Capital Markets)",
    company: "Capgemini (Sogeti)",
    period: "Pune, India",
    summary:
      "Acting Lead coordinating the Pune testing team, daily QA activities, and review meetings for Humana (Healthcare / Insurance) and Morgan Stanley (GTRS & RDRS, Capital Markets). UAT + regression delivery via QTest.",
    achievements: [
      "Acted as Acting Lead coordinating the Pune testing team, daily QA activities, and review meetings for Humana (Healthcare / Insurance) and Morgan Stanley (GTRS & RDRS, Capital Markets) engagements.",
      "Analysed requirements and translated them into UAT and regression testing activities using QTest.",
      "Provided stakeholder updates, test sign-off for critical user stories / releases, and status reports covering progress, risks, and challenges.",
      "Coordinated with Development, BA, interface, and user teams for issue resolution and testing activities.",
      "Managed defects, retesting, closure, production validation, and issue tracking; maintained issue logs and knowledge-transfer documentation.",
    ],
    stackGroups: [
      { label: "Clients", items: ["Humana", "Morgan Stanley GTRS", "Morgan Stanley RDRS"] },
      { label: "Testing", items: ["UAT", "Regression"] },
      { label: "Tools", items: ["QTest"] },
      { label: "Domains", items: ["Healthcare", "Insurance", "Capital Markets"] },
    ],
  },
  {
    role: "QA Analyst — Old Mutual Wealth (Capital Markets); PRISM (Capital Markets)",
    company: "Capita",
    period: "Pune, India",
    summary:
      "QA analyst on Old Mutual Wealth and PRISM capital markets programmes — SIT, Mobile Testing, Portal Management Tool (PMT) configuration, and RTM-driven test execution.",
    achievements: [
      "Analyzed Functional and Requirements documents and performed static testing for Old Mutual Wealth and PRISM capital markets programmes.",
      "Coordinated with Business Analysts to clarify requirements; reviewed test scenarios, conditions, and test data prepared by the team.",
      "Designed and executed test scenarios and test cases across multiple modules.",
      "Managed defect reporting and lifecycle using Quality Center; mapped requirements and test cases.",
      "Prepared and maintained the Requirement Traceability Matrix (RTM) and executed testing for PRISM Change Requests.",
      "Performed cross-browser System Integration Testing (SIT) and Mobile Testing; configured portal applications via Portal Management Tool (PMT).",
    ],
    stackGroups: [
      { label: "Clients", items: ["Old Mutual Wealth", "PRISM"] },
      { label: "Testing", items: ["SIT", "Mobile Testing", "Cross-Browser"] },
      { label: "Tools", items: ["Quality Center", "PMT"] },
      { label: "Traceability", items: ["RTM"] },
    ],
  },
];
