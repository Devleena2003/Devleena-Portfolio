import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  category: string;
  link?: string;
  frame?: "phone";
  number: number;
  wide: boolean;
};

const linkLabel = (url: string) => {
  if (url.includes("github.com")) return "GitHub";
  if (url.includes("arxiv.org")) return "arXiv";
  return "Live demo";
};

const ProjectCard = ({
  title,
  description,
  tech,
  image,
  category,
  link,
  frame,
  number,
  wide,
}: ProjectCardProps) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "group flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface text-fg transition-colors duration-300 hover:border-lime",
      wide && "lg:grid lg:grid-cols-[1.35fr_1fr]"
    )}
  >
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden",
        wide && "lg:aspect-auto lg:min-h-[23rem]",
        frame === "phone" ? "bg-lime" : "bg-ink"
      )}
    >
      {frame === "phone" ? (
        <img
          src={image}
          alt={title}
          width={393}
          height={852}
          loading="lazy"
          className="absolute top-8 left-1/2 w-[44%] max-w-52 -translate-x-1/2 rounded-[1.4rem] border-[6px] border-ink shadow-2xl transition-transform duration-500 group-hover:-translate-y-4"
        />
      ) : (
        <img
          src={image}
          alt={title}
          width={1280}
          height={608}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}
    </div>

    <div className={cn("flex flex-1 flex-col p-5 sm:p-7", wide && "lg:justify-center")}>
      <p className="eyebrow flex justify-between">
        <span>{category}</span>
        <span aria-hidden>{String(number).padStart(2, "0")}</span>
      </p>
      <h3
        className={cn(
          "mt-3 text-2xl leading-tight font-bold tracking-tight",
          wide && "lg:text-3xl"
        )}
      >
        {title}
      </h3>
      <p className="mt-3 text-soft">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
      {link && (
        <span
          className={cn(
            "mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-lime",
            wide && "lg:mt-2"
          )}
        >
          {linkLabel(link)}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden
          />
        </span>
      )}
    </div>
  </a>
);

export default ProjectCard;
