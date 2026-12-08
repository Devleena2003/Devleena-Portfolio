// Import new icons from lucide-react
import {
  Laptop,
  Globe,
  Database,
  Bot,
  Wrench,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

// Import specific tech icons from react-icons
import {
  FaPython,
 
  FaReact,
  FaNodeJs,
  FaDatabase,

  FaGitAlt, // New
  FaGithub, // New
  FaMicrosoft,
  FaBootstrap, // New
} from "react-icons/fa";
import {
  SiJavascript,
  SiCplusplus,
 
  SiExpress,
  SiTailwindcss,
 
 
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiPostman,
  SiKeras,
  SiExpo,
  SiFastapi,
  SiTypescript,
  SiVite,
  SiFigma,
  SiAdobexd,
  SiGooglecolab
} from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";

// --- DATA STRUCTURES ---

type Skill = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

type SkillCategory = {
  title: string;
  icon: React.ComponentType<LucideProps>;
  skills: Skill[];
};

export const skillsData: SkillCategory[] = [
  {
    title: "Languages",
    icon: Laptop,
    skills: [
     { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: FaPython },
      { name: "JavaScript", icon: SiJavascript },
     { name: "TypeScript", icon: SiTypescript },

      { name: "SQL", icon: FaDatabase },
    ],
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "Next.js", icon: RiNextjsFill },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "TailwindCSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: FaBootstrap },
       { name: "FastAPI", icon: SiFastapi }
      
      // React Native was moved from here
    ],
  },
  // ================= NEW CATEGORY =================
  {
    title: "App Development",
    icon: Smartphone,
    skills: [{ name: "React Native", icon: FaReact },
      { name: "Expo", icon: SiExpo }
     
    ],
  },
  // ================= NEW CATEGORY =================
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Google Colab", icon: SiGooglecolab },
      { name: "GenAI", icon: Sparkles },
      { name: "MCP", icon: FaMicrosoft },
      { name: "Postman", icon: SiPostman },
      { name: "Vite", icon: SiVite },
      { name: "Figma", icon: SiFigma },
       { name: "AdobeXD", icon: SiAdobexd },
        
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Firebase", icon: SiFirebase },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    title: "Machine Learning",
    icon: Bot,
    skills: [
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
      { name: "Keras", icon: SiKeras },
    ],
  },
];
