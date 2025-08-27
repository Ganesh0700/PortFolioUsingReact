import { LucideSquareArrowOutDownRight } from 'lucide-react';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaJava, FaPage4, Fa500Px } from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiExpress, SiTailwindcss, SiVite, SiVercel, SiMysql, SiPython, SiPostman, Si1And1, Si1Password } from 'react-icons/si';

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "React", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", icon: FaGitAlt },
      { name: "Postman", icon: SiPostman },
      { name: "Vercel", icon: SiVercel },
    ],
  },
  {
    category: "Other Languages",
    items: [
      { name: "Python", icon: SiPython },
      { name: "JAVA", icon: FaJava},
      { name: "C++", icon: Si1And1},

    ],
  },
  {
    category: "Core CS",
    items: [
      { name: "DSA", icon: LucideSquareArrowOutDownRight },
      { name: "OOP", icon: LucideSquareArrowOutDownRight },
      { name: "Operating System", icon: LucideSquareArrowOutDownRight},
    ],
  },
];

export default skills;