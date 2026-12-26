export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "domain",
    title: "Domain Expertise",
    skills: [
      "BFSI",
      "Insurance (Humana)",
      "Capital Markets (GTRS · RDRS · PRISM · Old Mutual Wealth)",
      "Healthcare",
      "Telecom (VMO2 · Starhub · Telefónica O2)",
    ],
  },
  {
    id: "test-types",
    title: "Test Types",
    skills: [
      "SIT",
      "UAT",
      "Regression",
      "Functional",
      "GUI",
      "Mobile",
      "API",
      "Database",
      "Salesforce",
    ],
  },
  {
    id: "automation",
    title: "Automation",
    skills: ["Tosca", "Selenium", "ATF"],
  },
  {
    id: "test-management",
    title: "Test Management",
    skills: ["Quality Center", "QTest", "Jira"],
  },
  {
    id: "governance",
    title: "Governance & Traceability",
    skills: [
      "Master Test Plan",
      "Impact Analysis",
      "Test Exit Report",
      "RTM",
      "Requirement Mapping",
    ],
  },
  {
    id: "release",
    title: "Release Management",
    skills: ["CAB", "PRB", "Release Sign-off"],
  },
  {
    id: "collaboration",
    title: "Collaboration",
    skills: ["Confluence", "Jira", "Stakeholder Management (BA, Dev, PO, Architects)"],
  },
  {
    id: "database",
    title: "Database",
    skills: ["SQL Server", "Toad"],
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infra",
    skills: ["Azure", "GCP", "UNIX", "AS400"],
  },
  {
    id: "methodology",
    title: "Methodology",
    skills: ["Agile", "Scrum", "Waterfall"],
  },
  {
    id: "ai-tools",
    title: "AI Tools",
    skills: ["GitHub Copilot"],
  },
  {
    id: "certifications",
    title: "Certifications",
    skills: ["ISTQB Foundation", "TOSCA Level 1", "TOSCA Level 2"],
  },
];
