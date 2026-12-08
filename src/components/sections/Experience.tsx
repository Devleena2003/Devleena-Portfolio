// src/sections/Experiences.tsx

import Section from "../layout/Section";
import Timeline from "../layout/Timeline";
import { experiencesData } from "../../data/experience";

const Experiences = () => (
  <Section id="experiences" title="Experiences" className="border-t border-line">
    <Timeline
      entries={experiencesData.map((item) => ({
        key: item.company,
        aside: <p className="eyebrow leading-relaxed !tracking-[0.02em]">{item.date}</p>,
        body: (
          <article>
            <h3 className="text-2xl leading-tight font-bold tracking-tight md:text-3xl">
              {item.title}
            </h3>
            <p className="mt-1 text-lg font-semibold text-brand">{item.company}</p>
            <p className="mt-4 max-w-2xl text-soft">{item.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <li key={skill} className="tag bg-surface">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ),
      }))}
    />
  </Section>
);

export default Experiences;
