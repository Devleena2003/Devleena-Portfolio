// src/sections/Projects.tsx

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Globe,
  Smartphone,
  Bot,
  Settings,
  ArrowUpRight,
} from "lucide-react";
import type { LucideProps } from "lucide-react";
import Section from "../layout/Section";
import ProjectCard from "./ProjectCard";
import { projectsData, type ProjectCategory } from "../../data/projects";

// Map icons to categories, with "All" getting the Rocket
const categoryIcons: { [key in ProjectCategory]: React.ComponentType<LucideProps> } = {
  "All": Rocket, // <-- CHANGED
  "Web App": Globe,
  "Mobile App": Smartphone,
  "AI/ML": Bot,
  "Other": Settings,
};

const filters: ProjectCategory[] = ["All", "Web App", "Mobile App", "AI/ML", "Other"];

// Calculate project counts
const filterCounts = projectsData.reduce<Partial<Record<ProjectCategory, number>>>(
  (counts, p) => {
    const category = p.category as ProjectCategory;
    counts[category] = (counts[category] || 0) + 1;
    return counts;
  },
  { All: projectsData.length }
);

const Projects = () => {
  // Set the initial active filter to "All"
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projectsData; // Return all projects
    }
    return projectsData.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <Section id="projects" title="Projects" night>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((filter) => {
          const Icon = categoryIcons[filter];
          const count = filterCounts[filter] || 0;
          if (count === 0) return null;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className="filter"
            >
              <Icon className="size-4" aria-hidden />
              {filter}
              <span className="font-mono text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project, index) => {
            // The first project leads; a lone last card also takes the full row
            const wide =
              index === 0 ||
              (index === filteredProjects.length - 1 && filteredProjects.length % 2 === 0);
            return (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={wide ? "md:col-span-2" : undefined}
              >
                <ProjectCard
                  {...project}
                  category={project.category as string}
                  number={projectsData.indexOf(project) + 1}
                  wide={wide}
                />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <a
        href="https://github.com/Devleena2003"
        target="_blank"
        rel="noopener noreferrer"
        className="btn mt-12"
      >
        GitHub
        <ArrowUpRight className="size-4" aria-hidden />
      </a>
    </Section>
  );
};

export default Projects;
