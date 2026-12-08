// src/sections/Hero.tsx

import { TypeAnimation } from "react-type-animation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import profileImage from "../../assets/profile.jpg";
import SocialLinks from "../layout/SocialLinks";
import { useMode } from "../../context/Mode";
import { PROFILE } from "../../data/profile";
import { experiencesData } from "../../data/experience";

const ROLES = ["A Passionate Developer", "A Creative Problem Solver", "An Avid Learner"];

// Quick facts for a first glance; each links to the section it comes from
const HIGHLIGHTS = [
  {
    label: "Experience",
    href: "#experiences",
    // newest entry first in the data, so this stays current
    title: experiencesData[0].title,
    detail: `${experiencesData[0].company} · ${experiencesData[0].date}`,
  },
  {
    label: "Education",
    href: "#education",
    title: "B.Tech in Computer Science and Engineering",
    detail: "Kalyani Government Engineering College · CGPA 8.5/10.0",
  },
  {
    label: "Research",
    href: "#achievements",
    title: "First Author of a Research Paper",
    detail: "ICCV 2025 Workshop (CVAM)",
  },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const { toggleMode } = useMode();

  return (
    <section id="home" className="scroll-mt-16">
      <div className="shell flex min-h-[calc(100svh-4rem)] flex-col justify-center gap-12 py-12 lg:gap-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_21rem] lg:gap-16">
          {/* Left Side: Content */}
          <div>
            <motion.h1 {...rise(0)} className="font-bold tracking-[-0.045em]">
              <span className="block text-3xl tracking-tight text-soft sm:text-4xl">Hey, I am </span>
              <span className="mt-1 block text-[clamp(4rem,20vw,8.75rem)] leading-[0.95] lg:text-[clamp(6rem,10.5vw,8.75rem)]">
                <span className="marker">Devleena</span>
              </span>
            </motion.h1>

            {/* Typing Animation */}
            <motion.p
              {...rise(0.08)}
              className="mt-6 min-h-8 font-mono text-lg font-medium text-brand sm:text-2xl"
            >
              <span className="sr-only">{ROLES.join(", ")}</span>
              <span aria-hidden>
                <span className="mr-2 text-subtle">&gt;</span>
                {reduceMotion ? (
                  ROLES[0]
                ) : (
                  <TypeAnimation
                    sequence={ROLES.flatMap((role) => [role, 1500])}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                )}
              </span>
            </motion.p>

            <motion.p {...rise(0.16)} className="mt-5 max-w-xl text-lg text-soft sm:text-xl">
              {PROFILE.summary}
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
              <a href="/CV.pdf" download className="btn btn-solid">
                <Download className="size-4" aria-hidden />
                Download CV
              </a>
              <a href="#projects" className="btn">
                Projects
                <ArrowDownRight className="size-4" aria-hidden />
              </a>
              <a href="#contact" className="btn">
                Contact
                <ArrowDownRight className="size-4" aria-hidden />
              </a>
            </motion.div>

            <motion.div {...rise(0.32)}>
              <SocialLinks className="mt-8" />
            </motion.div>
          </div>

          {/* Right Side: Portrait */}
          <motion.figure {...rise(0.12)} className="mx-auto w-full max-w-[19rem] lg:max-w-none">
            <div className="relative">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-md bg-lime" aria-hidden />
              <img
                src={profileImage}
                alt="Devleena's profile picture"
                width={1080}
                height={1350}
                fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-md border border-fg object-cover"
              />
            </div>
            <figcaption className="mt-6">
              <button
                type="button"
                onClick={toggleMode}
                aria-label="Switch to terminal mode"
                className="night group flex w-full items-center justify-between gap-3 rounded-md bg-bg px-4 py-3 text-left font-mono text-xs text-fg"
              >
                <span>
                  <span className="text-lime">devleena@portfolio</span>
                  <span className="text-subtle">:~$ </span>
                  help
                  <span className="term-cursor term-cursor-focused ml-1">&nbsp;</span>
                </span>
                <ArrowUpRight
                  className="size-4 text-lime transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </button>
            </figcaption>
          </motion.figure>
        </div>

        <motion.ul {...rise(0.4)} className="grid border-t border-fg md:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <li key={item.label} className="border-b border-line md:border-r md:border-b-0 md:last:border-r-0">
              <a
                href={item.href}
                className="group block h-full py-4 transition-colors hover:bg-surface md:px-5"
              >
                <span className="eyebrow flex items-center justify-between">
                  {item.label}
                  <ArrowDownRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden
                  />
                </span>
                <span className="mt-2 block font-display text-lg leading-snug font-semibold">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm text-subtle">{item.detail}</span>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Hero;
