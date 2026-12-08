// Portfolio-only assistant. No model or network: every answer is assembled from src/data,
// and anything that is not about this portfolio is politely declined.

import { achievementsData } from "../../data/achievements";
import { educationData } from "../../data/education";
import { experiencesData } from "../../data/experience";
import { PROFILE } from "../../data/profile";
import { projectsData, type Project } from "../../data/projects";
import { skillsData } from "../../data/skills";
import { SOCIAL_LINKS } from "../constants";

export type ChatLink = { label: string; href: string };
export type Reply = { text: string; links?: ChatLink[] };

export const SUGGESTIONS = [
  "Who is Devleena?",
  "Show me the projects",
  "What skills are listed?",
  "Work experience",
  "How can I get in touch?",
];

const REFUSAL: Reply = {
  text: "Sorry, I can only answer questions about Devleena: background, experience, projects, skills, education, achievements and contact details. Would you like to ask about one of those?",
};

const NOT_LISTED: Reply = {
  text: "Sorry, that isn't covered in this portfolio. For anything beyond it, you can contact Devleena directly.",
  links: [{ label: "Email Devleena", href: `mailto:${PROFILE.email}` }],
};

const social = (name: string): ChatLink => ({
  label: name,
  href: SOCIAL_LINKS.find((s) => s.name === name)!.url,
});

const section = (id: string, label: string): ChatLink => ({ label, href: `#${id}` });

const bullets = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

/** Lower-case and unify spellings so "Next.js", "nextjs" and "next js" match. */
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']s\b/g, "")
    .replace(/c\+\+/g, "cpp")
    .replace(/c#/g, "csharp")
    .replace(/\b(react|next|node|express|vue|chart)[\s.-]?js\b/g, "$1")
    .replace(/react[\s-]native/g, "reactnative")
    .replace(/tailwind[\s-]?css/g, "tailwind")
    .replace(/open[\s-]ai/g, "openai")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const has = (query: string, phrase: string) => ` ${query} `.includes(` ${phrase} `);

// ───────────────────────── Knowledge ─────────────────────────

const PROJECT_ALIASES: Record<string, string[]> = {
  Vibe: ["vibe"],
  Kanvas: ["kanvas"],
  "Depth-Aware": ["depth aware", "depth", "image captioning", "captioning"],
  Splitr: ["splitr"],
  AccessRide: ["accessride", "access ride", "ride booking"],
  "AI Resume Analyzer": ["resume analyzer", "resume analyser", "resumind"],
  Reloop: ["reloop", "reverse logistics"],
  MERNgpt: ["merngpt", "mern gpt", "mern"],
  Zephyr: ["zephyr"],
};

const findProject = (query: string): Project | undefined => {
  const key = Object.keys(PROJECT_ALIASES).find((name) =>
    PROJECT_ALIASES[name].some((alias) => has(query, alias))
  );
  return key ? projectsData.find((p) => p.title.startsWith(key)) : undefined;
};

// Every technology mentioned anywhere in the portfolio, keyed by its normalized spelling
const TECH = new Map<string, string>();
[
  ...skillsData.flatMap((c) => c.skills.map((s) => s.name)),
  ...projectsData.flatMap((p) => p.tech),
  // technologies from engineering roles (community roles list soft skills)
  ...experiencesData.filter((e) => /engineer|developer/i.test(e.title)).flatMap((e) => e.skills),
].forEach((name) => {
  const key = normalize(name);
  if (!TECH.has(key)) TECH.set(key, name);
});

// Looked up by company name, so adding a new job never shifts the others
const COMPANY_ALIASES: Record<string, string[]> = {
  "Tata Consultancy Services": ["tata", "tcs", "tata consultancy", "assistant system engineer", "insurance", "reinsurance"],
  "Aarish Technology": ["aarish"],
  SHEvolution: ["shevolution", "co founder", "cofounder"],
  "Google Developer Students Club": ["gdsc", "google developer", "google developers", "core team"],
};

const findExperience = (query: string) =>
  experiencesData.find((e) =>
    [normalize(e.company), ...(COMPANY_ALIASES[e.company] ?? [])].some((name) => has(query, name))
  );

// ───────────────────────── Intents ─────────────────────────

const TOPICS = {
  research: ["research", "paper", "publication", "publications", "published", "bydeway", "iccv", "cvam", "thesis", "arxiv", "author"],
  contact: ["contact", "reach", "email", "mail", "phone", "mobile number", "number", "call", "linkedin", "github", "twitter", "social", "socials", "connect", "message", "hire", "hiring", "get in touch"],
  resume: ["resume", "cv"],
  education: ["education", "college", "university", "degree", "btech", "b tech", "cgpa", "gpa", "grades", "marks", "school", "study", "studied", "studies", "courses", "subjects", "graduate", "graduated", "qualification"],
  achievements: ["achievement", "achievements", "award", "awards", "hackathon", "hackathons", "won", "win", "recognition", "leadership", "vice president", "class representative", "dsa", "sih", "indrive", "hackfest", "scaler", "certification", "certifications"],
  experience: ["experience", "experiences", "work", "worked", "working", "intern", "internship", "job", "jobs", "company", "companies", "career", "role", "roles", "employment"],
  projects: ["project", "projects", "built", "build", "made", "portfolio", "apps", "app", "applications", "web app", "web apps", "mobile app", "mobile apps", "ai ml"],
  skills: ["skill", "skills", "stack", "tech", "technologies", "technology", "technical", "languages", "language", "framework", "frameworks", "tools", "database", "databases", "frontend", "backend", "full stack", "fullstack", "expertise", "know", "knows", "machine learning", "ml", "web development", "app development"],
  interests: ["hobby", "hobbies", "interest", "interests", "free time", "outside of coding", "fun", "reading", "gardening", "music", "cooking"],
  about: ["who", "about", "introduce", "introduction", "background", "summary", "bio", "profile", "yourself", "herself", "devleena", "overview"],
} as const;

type Topic = keyof typeof TOPICS;

const matches = (query: string, topic: Topic) => TOPICS[topic].some((k) => has(query, k));

// Words that carry no topic of their own
const FILLER = new Set(
  ("a an the is are was were be been am do does did has have had can could would will may " +
    "i me my we us it its this that these those there here of in on at to for from with by and or " +
    "what which who whom where when why how much many any some all more tell show give list share " +
    "see know get find view send download link links please pls thanks hi hello hey want like " +
    "need looking look info information details detail about her his their them they she he you " +
    "your yours devleena das so also ok okay yes no now currently recent latest current best top " +
    "most main key listed used use uses using done completed").split(" ")
);

const VOCABULARY = new Set<string>(
  [
    ...Object.values(TOPICS).flat(),
    ...TECH.keys(),
    ...Object.values(PROJECT_ALIASES).flat(),
    ...Object.values(COMPANY_ALIASES).flat(),
    ...experiencesData.map((e) => normalize(e.company)),
  ].flatMap((phrase) => phrase.split(" "))
);

const aboutDevleena = (query: string) =>
  /\b(devleena|das|you|your|yours|she|her|they|their|them)\b/.test(query);

// ───────────────────────── Answers ─────────────────────────

const projectReply = (p: Project): Reply => ({
  text: `${p.title}\n${p.description}\n\nBuilt with: ${p.tech.join(", ")}`,
  links: [
    ...(p.link ? [{ label: "Open project", href: p.link }] : []),
    section("projects", "All projects"),
  ],
});

const experienceReply = (e: (typeof experiencesData)[number]): Reply => ({
  text: `${e.title} at ${e.company} (${e.date})\n\n${e.description}`,
  links: [section("experiences", "See experience")],
});

const contactReply = (query: string): Reply => {
  if (has(query, "github")) return { text: "Here is Devleena's GitHub.", links: [social("GitHub")] };
  if (has(query, "linkedin")) return { text: "Here is Devleena's LinkedIn.", links: [social("LinkedIn")] };
  if (has(query, "twitter")) return { text: "Here is Devleena's Twitter.", links: [social("Twitter")] };

  const links = [social("Mail"), social("LinkedIn"), social("GitHub"), social("Twitter"), section("contact", "Contact form")];
  if (/\b(phone|number|call)\b/.test(query)) {
    return {
      text: `The phone number on this site is partly hidden (${PROFILE.phone}). Email or LinkedIn is the best way to reach Devleena.`,
      links,
    };
  }
  return { text: `You can reach Devleena at ${PROFILE.email}, through the links below, or with the contact form.`, links };
};

const achievementsReply = (query: string): Reply => {
  const wanted = /hackathon|sih|indrive|hackfest|\bwon\b|\bwin\b/.test(query)
    ? "Hackathon"
    : /leadership|vice president|representative/.test(query)
      ? "Leadership"
      : /\bdsa\b|scaler/.test(query)
        ? "Program"
        : null;
  const list = achievementsData.filter((a) => !wanted || a.category === wanted);
  return {
    text: bullets(list.map((a) => `${a.title}, ${a.issuer} (${a.date})`)),
    links: [section("achievements", "See achievements")],
  };
};

const researchReply = (): Reply => {
  const paper = achievementsData.find((a) => a.category === "Academic")!;
  const project = findProject("depth aware");
  return {
    text: `${paper.title}, ${paper.issuer} (${paper.date})\n\n${paper.description}`,
    links: [
      section("achievements", "See details"),
      ...(project?.link ? [{ label: "Depth-aware captioning (arXiv)", href: project.link }] : []),
    ],
  };
};

const educationReply = (): Reply => ({
  text: educationData
    .map((e) => `${e.degree} (${e.date})\n${e.university}${e.score ? `\n${e.score.label}: ${e.score.value}` : ""}`)
    .join("\n\n"),
  links: [section("education", "See courses")],
});

const techReply = (keys: string[]): Reply => ({
  text: keys
    .map((key) => {
      const used = projectsData.filter((p) => p.tech.some((t) => normalize(t) === key));
      const name = TECH.get(key);
      const jobs = experiencesData.filter((x) => x.skills.some((t) => normalize(t) === key));
      if (!used.length && jobs.length)
        return `Yes, ${name} is part of Devleena's work at ${jobs.map((x) => x.company).join(", ")}.`;
      return used.length
        ? `Yes, ${name} is part of Devleena's stack. Used in: ${used.map((p) => p.title.split(" – ")[0]).join(", ")}.`
        : `Yes, ${name} is listed in Devleena's skills.`;
    })
    .join("\n"),
  links: [section("skills", "All skills")],
});

const projectsReply = (query: string): Reply => {
  const category = has(query, "mobile") ? "Mobile App" : /\b(ai|ml|machine learning)\b/.test(query) ? "AI/ML" : has(query, "web") ? "Web App" : null;
  const list = projectsData.filter((p) => !category || p.category === category);
  return {
    text: `${category ? `${category} projects` : "Projects"}:\n${bullets(list.map((p) => p.title.split(" – ")[0]))}\n\nAsk me about any one of them by name.`,
    links: [section("projects", "See projects")],
  };
};

const skillsReply = (query: string): Reply => {
  const only = /database/.test(query)
    ? "Databases"
    : /language/.test(query)
      ? "Languages"
      : /\btools\b/.test(query)
        ? "Tools & Technologies"
        : /machine learning|\bml\b/.test(query)
          ? "Machine Learning"
          : null;
  return {
    text: skillsData
      .filter((c) => !only || c.title === only)
      .map((c) => `${c.title}: ${c.skills.map((s) => s.name).join(", ")}`)
      .join("\n\n"),
    links: [section("skills", "See skills")],
  };
};

// ───────────────────────── Router ─────────────────────────

export const answer = (input: string): Reply => {
  const query = normalize(input);
  if (!query) return REFUSAL;

  if (/^(hi+|hello+|hey+|namaste|good (morning|afternoon|evening))( there)?$/.test(query))
    return { text: "Hello! What would you like to know about Devleena?" };
  if (/^(thanks?( you)?( so much)?|ok thanks|great|cool|nice|awesome)$/.test(query))
    return { text: "You're welcome! Anything else you'd like to know about Devleena?" };
  if (/^(bye|goodbye|see you)$/.test(query)) return { text: "Goodbye, and thanks for visiting!" };
  if (/^(help|what can you do|what can i ask( you)?)$|\b(who|what) are you\b|\bare you (a )?(bot|ai|human|real)\b/.test(query))
    return {
      text: "I'm an automated assistant for this portfolio. I can answer questions about Devleena's background, experience, projects, skills, education, achievements and contact details.",
    };

  // Requests to perform a task or teach something are never about the portfolio
  if (
    /^(write|generate|create|make|code|solve|calculate|translate|summari[sz]e|draft|compose|recommend|suggest|teach)\b/.test(query) ||
    /\b(can|could|will|would) you (please )?(write|generate|create|make|code|solve|calculate|translate|draft|compose|teach|help me)\b/.test(query) ||
    /\b(tell|say) (me )?a (joke|story|poem)\b|\bignore (all|your|the|previous)\b/.test(query) ||
    (/^how (do|can|should) i\b|^how to\b/.test(query) && !matches(query, "contact") && !matches(query, "resume"))
  )
    return REFUSAL;

  // Without naming Devleena, the whole question has to be made of portfolio words
  const personal = aboutDevleena(query);
  const unknown = query.split(" ").filter((w) => !FILLER.has(w) && !VOCABULARY.has(w) && !/^\d+$/.test(w));
  if (!personal && unknown.length > 0) return REFUSAL;

  const project = findProject(query);
  if (project) return projectReply(project);
  if (matches(query, "research")) return researchReply();
  const job = findExperience(query);
  if (job) return experienceReply(job);
  if (matches(query, "resume"))
    return { text: "You can download Devleena's CV here.", links: [{ label: "Download CV", href: PROFILE.cv }] };
  if (matches(query, "contact")) return contactReply(query);
  if (matches(query, "education")) return educationReply();
  if (matches(query, "achievements")) return achievementsReply(query);
  if (matches(query, "interests")) return { text: `In Devleena's words: "${PROFILE.interests}"`, links: [section("about", "About")] };

  const tech = [...TECH.keys()].filter((key) => has(query, key));
  if (tech.length) {
    // "what is React" asks for a definition, not about Devleena
    if (!personal && /^(what is|what are|define|explain|why)\b/.test(query)) return REFUSAL;
    return techReply(tech);
  }

  if (matches(query, "experience") && /\b(current|currently|now|present)\b/.test(query))
    return experienceReply(experiencesData[0]);

  if (matches(query, "experience"))
    return {
      text: `Experience:\n${bullets(experiencesData.map((e) => `${e.title}, ${e.company} (${e.date})`))}\n\nAsk about any of these for more detail.`,
      links: [section("experiences", "See experience")],
    };
  if (matches(query, "projects")) return projectsReply(query);
  if (matches(query, "skills")) {
    // "does she know Rust?" must not be answered with the whole skill list
    if (/\bknows?\b/.test(query) && unknown.length) return NOT_LISTED;
    return skillsReply(query);
  }

  // A bare "who"/"about" only counts when nothing unfamiliar came with it
  if (matches(query, "about") && unknown.length === 0)
    return {
      text: `${PROFILE.name}: ${PROFILE.summary}`,
      links: [section("about", "Read more"), { label: "Download CV", href: PROFILE.cv }],
    };

  return personal ? NOT_LISTED : REFUSAL;
};
