// Vertical timeline whose rail fills as you scroll (Experience + Education)

import { useRef, type ReactNode } from "react";
import { motion, useScroll } from "framer-motion";
import { Reveal } from "./Section";

type TimelineEntry = {
  key: string;
  aside: ReactNode;
  body: ReactNode;
};

const Timeline = ({ entries }: { entries: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <div ref={ref} className="relative">
      <div className="absolute top-2 bottom-0 left-[5px] w-px bg-line md:left-[15rem]" aria-hidden />
      <motion.div
        className="absolute top-2 bottom-0 left-1 w-[3px] origin-top bg-brand md:left-[calc(15rem-1px)]"
        style={{ scaleY: scrollYProgress }}
        aria-hidden
      />
      <ol>
        {entries.map((entry) => (
          <li
            key={entry.key}
            className="relative pb-14 pl-8 last:pb-0 md:grid md:grid-cols-[15rem_1fr] md:pl-0"
          >
            <span
              className="absolute top-1.5 left-0 size-[11px] border-2 border-fg bg-lime md:left-[calc(15rem-5px)]"
              aria-hidden
            />
            <div className="mb-3 md:mb-0 md:pr-8">
              <div className="md:sticky md:top-24">{entry.aside}</div>
            </div>
            <Reveal className="md:pl-12">{entry.body}</Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Timeline;
