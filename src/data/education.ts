export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Engineering, Computer Science & Engineering",
    institution: "Rajiv Gandhi Technical University, Bhopal",
    period: "2013",
  },
];

export const certifications: Certification[] = [
  {
    title: "ISTQB Foundation Level",
    issuer: "ISTQB",
  },
  {
    title: "TOSCA Level 1 Certification",
    issuer: "Tricentis",
  },
  {
    title: "TOSCA Level 2 Certification",
    issuer: "Tricentis",
  },
];

export const achievements: Achievement[] = [];
