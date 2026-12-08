// src/sections/Education.tsx

import Section from "../layout/Section";
import Timeline from "../layout/Timeline";
import { educationData } from "../../data/education";

// --- COMPONENT LOGIC & JSX ---

const Education = () => (
  <Section id="education" title="Education" className="border-t border-line">
    <Timeline
      entries={educationData.map((edu) => ({
        key: edu.degree,
        aside: (
          <p className="font-display text-3xl leading-none font-bold tracking-tight whitespace-nowrap">
            {edu.date}
          </p>
        ),
        body: (
          <article>
            <h3 className="text-2xl leading-tight font-bold tracking-tight md:text-3xl">
              {edu.degree}
            </h3>
            <p className="mt-2 text-lg text-soft">{edu.university}</p>

            {edu.score && (
              <p className="mt-4 inline-flex flex-wrap items-baseline gap-x-3 rounded-md bg-lime px-4 py-2 text-ink">
                <span className="font-mono text-xs font-bold tracking-widest uppercase">
                  {edu.score.label}:
                </span>
                <span className="font-display text-xl font-bold">{edu.score.value}</span>
              </p>
            )}

            <h4 className="eyebrow mt-8 mb-1">Key Courses & Subjects</h4>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {edu.courses.map((course) => (
                <li
                  key={course.name}
                  className="group flex items-center gap-3 border-b border-line py-3 font-medium"
                >
                  <course.icon
                    className="size-5 shrink-0 text-brand transition-transform group-hover:scale-125"
                    aria-hidden
                  />
                  {course.name}
                </li>
              ))}
            </ul>
          </article>
        ),
      }))}
    />
  </Section>
);

export default Education;
