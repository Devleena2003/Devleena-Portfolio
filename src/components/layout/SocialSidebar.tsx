// src/components/layout/SocialSidebar.tsx

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { SOCIAL_LINKS } from "../constants";

/** Floating rail, only on wide screens where it cannot cover content. */
const SocialSidebar = () => (
  <aside
    aria-label="Social links"
    className="fixed right-4 bottom-24 z-30 hidden flex-col rounded-md border border-white/20 bg-ink p-1 min-[1340px]:flex"
  >
    <TooltipProvider>
      {SOCIAL_LINKS.map((social) => (
        <Tooltip key={social.name} delayDuration={0}>
          <TooltipTrigger asChild>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-10 items-center justify-center rounded text-[#f3effb] transition-colors hover:bg-lime hover:text-ink"
            >
              <social.icon className="size-[18px]" aria-hidden />
              <span className="sr-only">{social.name}</span>
            </a>
          </TooltipTrigger>
          <TooltipContent side="left" className="border-white/20 bg-ink text-white">
            <p>{social.name}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </TooltipProvider>
  </aside>
);

export default SocialSidebar;
