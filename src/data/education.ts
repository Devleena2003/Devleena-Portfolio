// All necessary icons are imported directly into this file
import {
  CodeXml,
  Database,
  GanttChartSquare,
  MonitorSmartphone,
  Network,
  Calculator,
  Dna,
  FlaskConical,
  Atom,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

// --- DATA STRUCTURES & DATA (Self-contained in this file) ---

// Type definition for a single course/subject
type Course = {
  name: string;
  icon: React.ComponentType<LucideProps>;
};

// Type definition for a single education entry
type EducationItem = {
  date: string;
  degree: string;
  university: string;
  score?: { label: string; value: string };
  courses: Course[];
};

// The data array for all your education history
export const educationData: EducationItem[] = [
  {
    date: "2021 - 2025",
    degree: "B.Tech in Computer Science and Engineering",
    university: "Kalyani Government Engineering College",
    score: { label: "CGPA", value: "8.5/10.0" },
    courses: [
      { name: "Data Structures & Algorithms", icon: CodeXml },
      { name: "Database Management Systems", icon: Database },
      { name: "Operating Systems", icon: MonitorSmartphone },
      { name: "Computer Networks", icon: Network },
      { name: "Software Engineering", icon: GanttChartSquare },
    ],
  },
  {
    date: "2012 - 2020",
    degree: "High School Education",
    university: "Ashoknagar Banipith Girl's High School", // <-- Replace with your school name!
    score: { label: "Grades", value: "12th: 92% | 10th: 89%" },
    courses: [
      { name: "Physics", icon: Atom },
      { name: "Chemistry", icon: FlaskConical },
      { name: "Mathematics", icon: Calculator },
      { name: "Biology", icon: Dna },
    ],
  },
];
