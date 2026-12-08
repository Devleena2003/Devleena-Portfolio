// --- DATA STRUCTURES ---

// "All" is now our primary filter category
export type ProjectCategory = "All" | "Web App" | "Mobile App" | "AI/ML" | "Other";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  category: Omit<ProjectCategory, "All">; // A project must belong to a specific category
  link?: string;
  /** Tall phone screenshots get their own frame */
  frame?: "phone";
};

// Your project data - no more `isFeatured` flag
export const projectsData: Project[] = [
    {
    title: "Vibe",
    description: "This project is a Next.js application that empowers users to generate code using AI prompts, experiment with it in a browser-based sandbox, persist workspaces, and deploy projects.",
    tech: ["OpenAI","NextJS", "Convex", "Sandpack-react","Google OAuth","GitHub API"],
    image: "/optimized/Vibe.webp",
    category: "Web App",
    link: "https://github.com/Devleena2003/Vibe"
  },
    {
    title: "Kanvas",
    description: "A full-stack collaborative expense splitting app.",
    tech: ["TypeScript","NextJS", "Liveblocks","Convex", "Clerk","TailwindCSS","Shadcn UI","Zustand"],
    image: "/optimized/Kanvas.webp",
      category: "Web App",
    link:"https://github.com/Devleena2003/Kanvas"
  },
  {
    title: "Depth-Aware Image Captioning – Multimodal AI Caption Generator",
    description: "Generates detailed image captions using depth estimation and vision-language models.",
    tech: ["Python", "Gradio", "Depth Anything V2","GQA", "Kosmos-2", "Hugging Face Transformers"],
    image: "/optimized/depth.webp",
    category: "Web App", // It's now just a Web App
    link:"https://arxiv.org/abs/2507.08679"
  },
   {
    title: "Splitr",
    description: "A full-stack collaborative expense splitting app focusing on production grade pattern.",
    tech: ["NextJS", "Convex", "Clerk","Inngest","TailwindCSS","Shadcn UI"],
    image: "/optimized/splitr.webp",
     category: "Web App",
    link:"https://splitr-azure.vercel.app"
  },
     
  {
    title: "AccessRide – An Accessibility-Focused Ride Booking App",
    description: "A React Native app designed to provide inclusive and user-friendly transportation for people with disabilities.",
    tech: ["React Native", "Expo", "Firebase", "Google Maps API"],
    image: "/optimized/location.webp",
    frame: "phone",
    category: "Mobile App",
    link:"https://github.com/Devleena2003/AccessRide_inDrive"
  },
       {
    title: "AI Resume Analyzer",
    description: "An AI-powered Resume Analyzer.Upload candidate resumes, and use AI to automatically evaluate that match job requirements. ",
    tech: ["ReactJS", "TypeScript", "PuterJS", "React Router","TailwindCSS","Zustand","Claude AI"],
    image: "/optimized/resumind.webp",
         category: "AI/ML",
    link:"https://github.com/Devleena2003/AI-Resume-Analyzer"
  },
  {
    title: "Reloop – A Reverse Logistics Optimization Platform",
    description: "An intelligent system to manage, track, and analyze product return/exchange patterns.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Machine Learning", "Chart.js"],
    image: "/optimized/reloop.webp",
    category: "AI/ML",
    link:"https://github.com/Devleena2003/Reloop"
  },
  {
    title: "MERNgpt-AI Chatbot",
    description: "A customer service chatbot using NLP to understand and respond to user queries.",
    tech: ["Open AI", "MongoDB", "ReactJS","TailwindCSS"],
    image: "/optimized/merngpt.webp",
    category: "AI/ML",
    link:"https://github.com/Devleena2003/MERN-gpt"
  },
   {
    title: "Zephyr",
    description: "A customer service chatbot using NLP to understand and respond to user queries.",
    tech: [ "ReactJS","Vite","TailwindCSS","Framer Motion"],
    image: "/optimized/Zephyr.webp",
     category: "AI/ML",
    link:"https://zephyr-pc.in/"
  }
 
 
];
