export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "vmo2-virgin-media-o2",
    name: "VMO2 — Virgin Media O2 (Telecom)",
    description:
      "Test Manager ownership for VMO2 at Tech Mahindra — leading the QA team, coordinating testing activities, test data, execution plans, and preparing Master Test Plan, Impact Analysis, and Test Exit Report.",
    approach: [
      "QA team leadership and testing coordination for VMO2",
      "Master Test Plan, Impact Analysis, Test Exit Report ownership",
      "Frontend + backend integration and connectivity validation",
      "Daily stand-ups, PRB meetings, and release planning",
      "Defect, risk, and dependency tracking with offshore escalation",
    ],
    impact:
      "Ensured release readiness and risk visibility across VMO2 integration programs.",
    tech: ["Master Test Plan", "Impact Analysis", "Jira", "Confluence", "Agile"],
  },
  {
    id: "starhub-telecom",
    name: "Starhub — Telecom (Senior QA Lead)",
    description:
      "Regression test lead for Starhub — functional, regression, API, mobile, and rollback across plan / device purchases, eKYC, and CRM workflows with Tosca, Selenium, and ATF automation.",
    approach: [
      "Led regression testing and coordinated QA team, test packs, and test data",
      "Functional, regression, API, mobile, rollback testing for plan / device purchases, eKYC, CRM",
      "Automation framework development with Tosca, Selenium, ATF",
      "Scrum, defect, release, and CAB participation",
    ],
    impact:
      "Protected revenue-critical Starhub telecom flows across regression and release cycles.",
    tech: ["Tosca", "Selenium", "ATF", "API", "Mobile", "Jira", "CAB"],
  },
  {
    id: "o2-telefonica-alarms",
    name: "Telefónica UK / O2 — Alarm & Incident QA",
    description:
      "Alarm workflow and incident status QA for Telefónica UK / O2 — Netcool, Splunk, BMC Remedy, PuTTY on UNIX with ORT issue-resolution participation.",
    approach: [
      "Requirement analysis with BAs and Test Managers",
      "Alarm workflow and incident status validation",
      "ORT (Operational Readiness Testing) call participation",
      "Defect logging, retest, closure, and production fix tracking",
    ],
    impact:
      "Shortened incident resolution and improved alarm workflow reliability for Telefónica O2.",
    tech: ["Netcool", "Splunk", "BMC Remedy", "PuTTY", "UNIX", "Jira"],
  },
  {
    id: "humana-healthcare-insurance",
    name: "Humana — Healthcare & Insurance (Acting Lead)",
    description:
      "Acting Lead for the Humana Healthcare / Insurance programme at Capgemini (Sogeti) — coordinating the Pune team, UAT, and regression via QTest with full defect lifecycle ownership.",
    approach: [
      "Pune testing team coordination and daily QA activities",
      "Requirement analysis → UAT and regression testing via QTest",
      "Stakeholder updates and test sign-off for critical user stories / releases",
      "Development / BA / interface / user team coordination",
      "Defect, retest, closure, and production validation",
    ],
    impact:
      "Delivered reliable UAT and regression sign-offs across Humana healthcare / insurance surfaces.",
    tech: ["QTest", "UAT", "Regression", "Healthcare", "Insurance"],
  },
  {
    id: "morgan-stanley-gtrs-rdrs",
    name: "Morgan Stanley — GTRS & RDRS (Capital Markets)",
    description:
      "Acting Lead for Morgan Stanley GTRS and RDRS Capital Markets engagements at Capgemini (Sogeti) — translating requirements into UAT / regression testing with QTest.",
    approach: [
      "Team coordination for Morgan Stanley GTRS & RDRS programmes",
      "Requirement analysis → UAT + regression via QTest",
      "Test sign-off for critical user stories / releases",
      "Production validation and issue tracking",
    ],
    impact:
      "Ensured smooth UAT delivery and release sign-off for Morgan Stanley capital-markets engagements.",
    tech: ["QTest", "UAT", "Regression", "GTRS", "RDRS", "Capital Markets"],
  },
  {
    id: "old-mutual-wealth-prism",
    name: "Old Mutual Wealth & PRISM — Capital Markets",
    description:
      "QA Analyst on Old Mutual Wealth and PRISM capital markets programmes at Capita — SIT, Mobile, cross-browser testing with Quality Center defect lifecycle and RTM-driven coverage.",
    approach: [
      "Static testing of functional and requirement documents",
      "Test scenario / case design and defect lifecycle in Quality Center",
      "RTM preparation and maintenance",
      "Cross-browser SIT and Mobile testing",
      "Portal application configuration via Portal Management Tool (PMT)",
    ],
    impact:
      "Protected release quality for capital-markets Change Requests on PRISM and Old Mutual Wealth.",
    tech: ["Quality Center", "SIT", "Mobile Testing", "Cross-Browser", "RTM", "PMT"],
  },
];
