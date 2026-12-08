// src/sections/Skills.tsx

import Section, { Reveal } from "../layout/Section";
import { skillsData } from "../../data/skills";

const Skills = () => (
  <Section id="skills" title="Skills & Expertise" className="border-t border-line bg-surface">
    <div className="border-t border-fg">
      {skillsData.map((category) => (
        <Reveal key={category.title}>
          <div className="grid gap-5 border-b border-line py-7 md:grid-cols-[17rem_1fr] md:gap-8">
            <div className="flex items-center gap-3 self-start">
              <category.icon className="size-6 shrink-0 text-brand" aria-hidden />
              <h3 className="text-xl font-bold tracking-tight">{category.title}</h3>
              <span className="eyebrow ml-auto" aria-hidden>
                {String(category.skills.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group flex items-center gap-2.5 rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm font-medium transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-(--pop-bg) hover:text-(--pop-fg)"
                >
                  <skill.icon className="size-5 shrink-0 text-soft transition-colors group-hover:text-(--pop-icon)" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
