import { FaGraduationCap, FaTrophy, FaUsers, FaCode } from 'react-icons/fa';

// Define the structure for a single achievement
export interface Achievement {
    category: 'Academic' | 'Hackathon' | 'Leadership' | 'Program';
    icon: React.ReactNode;
    title: string;
    issuer: string;
    date: string;
    description: string;
    value?: string; // Optional field for things like prize money or key stats
    highlights?: string[]; // Optional array for key highlight tags
}

// --- All your achievement data is structured here ---
export const achievementsData: Achievement[] = [
   
    {
        category: 'Academic',
        icon: <FaGraduationCap />,
        title: 'First Author of a Research Paper',
        issuer: 'ICCV 2025 Workshop (CVAM)',
        date: 'To be published 2025',
        description: 'Authored the paper "ByDeWay: Boost Your Multimodal LLM with DEpth Prompting in a Training-Free Way", originating from my B.Tech Thesis.',
        highlights: ['First Author', 'Innovation', 'Multimodal LLMs'],
    },
    {
        category: 'Hackathon',
        icon: <FaTrophy />,
        title: '1st Runner Up – inCode Hackathon',
        issuer: 'inDrive',
        date: '2023',
        description: 'Secured the second position in a competitive 24-hour hackathon focused on mobility solutions.',
        highlights: ['Podium Finish', 'Teamwork', 'Rapid Prototyping'],
    },
    {
        category: 'Hackathon',
        icon: <FaTrophy />,
        title: '1st Runner Up – HackFest 2022',
        issuer: 'GDSC KGEC',
        date: '2022',
        description: 'Achieved 1st runner-up in a college-level hackathon, developing a solution for a local community problem.',
        highlights: ['Problem Solving', 'Collaboration'],
    },
    {
        category: 'Hackathon',
        icon: <FaTrophy />,
        title: 'Finalist – Smart India Hackathon (SIH)',
        issuer: 'Government of India',
        date: '2023',
        description: 'Reached the national finals of India\'s largest hackathon, presenting a solution to a government problem statement.',
        highlights: ['National Level', 'Innovation', 'Presentation Skills'],
    },
    {
        category: 'Leadership',
        icon: <FaUsers />,
        title: 'College Vice President',
        issuer: 'Kalyani Government Engineering College',
        date: '2024 - 2025',
        description: 'Oversaw student bodies, coordinated fests, and represented the student voice in college-wide decision-making.',
        highlights: ['Executive Leadership', 'Event Management', 'Student Advocacy'],
    },
    {
        category: 'Leadership',
        icon: <FaUsers />,
        title: 'Class Representative',
        issuer: 'Department of Computer Science and Engineering',
        date: '2021 - 2025',
        description: 'Acted as the primary bridge between students and faculty for four consecutive years, resolving issues and organizing academic events.',
        highlights: ['Consistent Leadership', 'Communication', 'Problem Resolution'],
    },
    {
        category: 'Program',
        icon: <FaCode />,
        title: '100 Days of DSA Challenge',
        issuer: 'Scaler Academy',
        date: 'Completed 2023',
        description: 'Successfully completed a rigorous 100-day challenge focused on mastering Data Structures and Algorithms.',
        highlights: ['Consistency', 'DSA Mastery', 'Problem Solving'],
    },
];
