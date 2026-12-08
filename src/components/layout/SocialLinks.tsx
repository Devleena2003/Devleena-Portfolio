// Inline row of social links (hero, mobile menu, footer)

import { SOCIAL_LINKS } from "../constants";
import { cn } from "../../lib/utils";

const SocialLinks = ({ className }: { className?: string }) => (
  <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
    {SOCIAL_LINKS.map((social) => (
      <li key={social.name}>
        <a
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 py-1 text-sm font-medium text-soft transition-colors hover:text-fg"
        >
          <social.icon className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
            {social.name}
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
