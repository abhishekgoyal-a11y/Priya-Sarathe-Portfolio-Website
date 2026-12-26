"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Experience"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I&rsquo;ve been building quality."
          description="12+ years across Tech Mahindra (VMO2, Starhub, Telefónica O2), Capgemini Sogeti (Humana, Morgan Stanley GTRS / RDRS), and Capita (Old Mutual Wealth, PRISM)."
        />
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
