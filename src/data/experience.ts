type ExperienceItem = {
  date: string;

  title: string;
  company: string;
  description: string;
  skills: string[];
};

export const experiencesData: ExperienceItem[] = [
   {
  date: "February 2026 - Present",

  title: "Assistant System Engineer",
  company: "Tata Consultancy Services",

  description:
    "Working on an enterprise-level insurance application , contributing to production support, application enhancements, and backend development. Involved in the Reinsurance module, working on PL/SQL procedures, packages, SQL queries, and database operations to support business workflows and reporting requirements. Developed and optimized database procedures for report generation, data processing, and business logic implementation. Worked across the application flow involving AngularJS frontend, C# services, VB.NET business logic, and SQL database layers. Contributed to GST-related reporting, data validation, debugging, issue resolution, and production maintenance while collaborating with cross-functional teams to ensure application reliability and smooth business operations.",

  skills: [
    "SQL",
    "PL/SQL",
    "Oracle Database",
    "AngularJS",
    "C#",
    
    "REST APIs",
    "Database Development",
    "Stored Procedures",
    "Debugging",
    "Production Support",
    "Application Maintenance",
    
    "Enterprise Application Development",
    "Insurance Domain"
  ],
},
    {
    date: "October 2025 - November 2025",

    title: "Full Stack Developer Intern",
    company: "Aarish Technology",
    description:
      "Worked on building and improving production-level features across the stack. Redesigned major UI flows, fixed rendering issues, and delivered polished, usable screens end-to-end in React + TypeScript. Created and optimized REST APIs, designed ORM schemas, handled database migrations, and built stable relations for smooth data flow. Implemented 3D-based features including 360° video support, object placement, visibility logic, and automation scripts for video generation and ensured everything worked seamlessly between frontend and backend.",
    skills: [ "React.js",
    "TypeScript", "Python","NodeJS",
    "Tailwind CSS",
    "UI Development",
    "Debugging",
    "Performance Optimization",
    "REST APIs",
    "Prisma",
    
    "Version Control (Git)"],
  },
  {
    date: "August 2023 - September 2025",

    title: "Co-founder",
    company: "SHEvolution",
    description:
      "As the co-founder of SHEvolution, I helped build a community-driven initiative focused on empowering women in tech through mentorship, workshops, and hands-on learning opportunities. I organized events, curated beginner-friendly learning tracks, and mentored students in web development, open-source, and personal branding. My role also involved collaborating with industry professionals, designing outreach strategies, and creating a safe, inclusive environment for aspiring women in STEM.",
    skills: ["Community Building", "Tech Mentorship", "Leadership", "STEM Empowerment"],
  },
  {
    date: "May 2022 - August 2024",

    title: "Core Team Member",
    company: "Google Developer Students Club",
    description:
      "As a core team member of GDSC at my college, I led and contributed to technical events, hackathons, and coding workshops that encouraged student participation in real-world tech. I played an active role in managing speaker sessions, hands-on projects, and collaborative learning events. I also mentored juniors in areas like frontend development, Git/GitHub, and open-source contributions, helping foster a stronger developer ecosystem on campus.",
    skills: ["Open Source", "Hackathon ", "Event Management", "Project Collaboration"],
  },

];
