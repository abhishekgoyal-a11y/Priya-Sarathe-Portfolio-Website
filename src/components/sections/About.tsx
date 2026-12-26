"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  Database,
  FileCheck2,
  GitBranch,
  Landmark,
  Network,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ContactBrandIcon } from "@/components/ui/ContactBrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

type ExpertiseArea = {
  icon: LucideIcon;
  title: string;
  detail: string;
  iconBg: string;
  iconColor: string;
  gradient: string;
};

const expertiseAreas: ExpertiseArea[] = [
  {
    icon: Landmark,
    title: "BFSI & Capital Markets",
    detail: "Morgan Stanley GTRS · RDRS · PRISM · Old Mutual Wealth",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-500",
    gradient: "from-violet-500/20 to-violet-500/5",
  },
  {
    icon: FileCheck2,
    title: "SIT · UAT · Regression",
    detail: "End-to-end functional, GUI, Mobile, API, DB",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
    gradient: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Sparkles,
    title: "Automation",
    detail: "Tosca · Selenium · ATF",
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-500",
    gradient: "from-indigo-500/20 to-indigo-500/5",
  },
  {
    icon: Network,
    title: "Governance & RTM",
    detail: "Master Test Plan · Impact · RTM · Exit Report",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
    gradient: "from-amber-500/20 to-amber-500/5",
  },
  {
    icon: GitBranch,
    title: "Release Management",
    detail: "CAB · PRB · Release Sign-off",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-500",
    gradient: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    icon: Database,
    title: "Database Testing",
    detail: "SQL Server · Toad",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-500",
    gradient: "from-cyan-500/20 to-cyan-500/5",
  },
  {
    icon: Cloud,
    title: "Cloud & Infra",
    detail: "Azure · GCP · UNIX · AS400",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-500",
    gradient: "from-rose-500/20 to-rose-500/5",
  },
  {
    icon: Users,
    title: "Stakeholder Mgmt",
    detail: "BAs · Developers · POs · Architects · RMs",
    iconBg: "bg-teal-500/10",
    iconColor: "text-teal-500",
    gradient: "from-teal-500/20 to-teal-500/5",
  },
];

export function About() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="about" className="section-padding" aria-label="About me">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="About"
          title="BFSI, Insurance, and Capital Markets QA leadership."
          description="12+ years delivering SIT, UAT, regression, and automation across BFSI, Insurance (Humana), Capital Markets (Morgan Stanley GTRS / RDRS · PRISM · Old Mutual Wealth), Healthcare, and Telecom (VMO2 · Starhub · Telefónica O2)."
        />

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          <motion.article
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-3 lg:p-8"
          >
            <div
              aria-hidden
              className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-primary/40 via-primary to-primary/40"
            />
            <p className="text-base leading-relaxed text-foreground/90">
              {personal.about}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
              {personal.supportingTags.map((tag) => (
                <li key={tag}>
                  <span className="inline-flex rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/80">
                    {tag}
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.aside
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl"
              />
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Experience
              </p>
              <p className="mt-2 text-4xl font-bold tracking-tight text-gradient leading-none">
                {personal.experience}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Senior QA Analyst across enterprise BFSI, Capital Markets, and Telecom.
              </p>
            </div>

            <a
              href={`mailto:${personal.email}`}
              className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
            >
              <ContactBrandIcon name="Email" />
              <div className="min-w-0">
                <div className="font-heading text-sm font-semibold">Email</div>
                <div className="truncate text-sm text-muted-foreground">
                  {personal.email}
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-sm">
              <ContactBrandIcon name="Location" />
              <div>
                <div className="font-heading text-sm font-semibold">Location</div>
                <div className="text-sm text-muted-foreground">
                  {personal.location}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        <div className="mt-10">
          <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Core expertise
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {expertiseAreas.map((area, i) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  whileHover={reduced ? undefined : { y: -2 }}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md hover:border-primary/25"
                >
                  <div
                    aria-hidden
                    className={`absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r ${area.gradient}`}
                  />
                  <div
                    className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${area.iconBg}`}
                  >
                    <Icon className={`h-4 w-4 ${area.iconColor}`} />
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {area.title}
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {area.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
