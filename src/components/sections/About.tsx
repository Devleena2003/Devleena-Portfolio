// src/sections/About.tsx

import Section, { Reveal } from "../layout/Section";
import { PROFILE } from "../../data/profile";

const keywords = [
  "Software Developer",
  "Programmer",
  "UI/UX Designer",
  "Dreamer",
  "Explorer",
];

const About = () => {
  return (
    <Section id="about" title="About Me" className="border-t border-line">
      <Reveal>
        <p className="max-w-4xl font-display text-2xl leading-snug font-medium tracking-tight md:text-[2rem]">
          Hello! I’m Devleena Das, a Computer Science Engineering Graduate and passionate developer
          with a strong foundation in C++, React.js, TypeScript, Tailwind CSS, Nodejs, ExpressJS ,
          databases and hands-on experience with Next.js, React Native, and FastAPI.
        </p>
      </Reveal>

      <Reveal className="mt-10 grid gap-8 text-lg text-soft md:grid-cols-2 md:gap-14">
        <p>
          I love building clean, responsive, and user-focused web and mobile interfaces that not
          only function well but also feel intuitive and engaging. With a strong eye for detail and
          a problem-solving mindset, I bring the ability to turn ideas into scalable, maintainable
          code while collaborating effectively in agile environments. I’ve worked on real-world
          projects that integrate Generative AI, mobile-first design and I thrive on learning,
          adapting, and contributing meaningfully from day one.
        </p>
        <p>
          What sets me apart is my curiosity, commitment, and a genuine passion for creating
          impactful digital experiences. {PROFILE.interests}
        </p>
      </Reveal>

      <Reveal className="mt-16">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-fg py-6">
          {keywords.map((keyword) => (
            <li
              key={keyword}
              className="group flex items-center gap-3 font-display text-xl font-semibold tracking-tight md:text-2xl"
            >
              <span
                className="inline-block text-brand transition-transform duration-500 group-hover:rotate-180"
                aria-hidden
              >
                ✳
              </span>
              {keyword}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
};

export default About;
