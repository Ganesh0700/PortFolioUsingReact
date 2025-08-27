import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJsSquare, FaGithub } from 'react-icons/fa';
import { SiExpress, SiMongodb, SiTailwindcss } from 'react-icons/si';

const projects = [
  {
    id: 1,
    title: "ExpressNote – Personal Journaling Web App",
    description: "A full-stack web application built with the MERN stack for managing daily journals and tasks. It provides a responsive interface to efficiently create, view, update, and delete journal entries, enhancing productivity and personal organization.",
    image: "/images/1.png", 
    tags: [
      { name: "React", icon: FaReact, color: "text-blue-500" },
      { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
      { name: "Express", icon: SiExpress, color: "text-gray-500" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-700" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
    ],
    liveLink: "https://express-notes-nu.vercel.app/", 
    githubLink: "https://github.com/ganeshbramhane", 
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "This is My personal portfolio website showcasing my projects, skills, and experience as a Full Stack Web Developer. Built with React and Tailwind CSS for a modern and responsive design.",
    image: "/images/temp2.png", 
    tags: [
      { name: "HTML", icon: FaHtml5, color: "text-orange-500" },
      { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
      { name: "JavaScript", icon: FaJsSquare, color: "text-yellow-500" },
    ],
    liveLink: "#",
    githubLink: "#",
  },
  // Add more project
];

export default projects;