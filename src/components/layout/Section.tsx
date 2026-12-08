// Shared section shell + scroll reveal

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { NAVIGATION_LINKS } from "../constants";
import { cn } from "../../lib/utils";

export const Reveal = ({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -60px 0px" }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  /** Renders the section on the dark aubergine band */
  night?: boolean;
  className?: string;
  children: ReactNode;
};

const Section = ({ id, title, intro, night, className, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={cn("scroll-mt-16 bg-bg text-fg", night && "night", className)}
  >
    <div className="shell py-20 md:py-28">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-5 flex items-center gap-4">
          <span className="eyebrow" aria-hidden>
            {String(NAVIGATION_LINKS.indexOf(id) + 1).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden />
        </div>
        <h2
          id={`${id}-title`}
          className="text-[clamp(2.5rem,7vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.035em]"
        >
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-soft">{intro}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
