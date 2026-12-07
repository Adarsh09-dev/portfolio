import {
    Code2,
   
    Heart,
    Coffee,
    BookOpen,
   
    Database,
    Server,
    Cloud,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

import { FiGithub, FiLinkedin, FiX } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/project-1.png"
import PROJECT_IMG_2 from "../assets/images/project-2 copy 2.png"
import PROJECT_IMG_3 from "../assets/images/project-3 copy 3.png"



export const SKILL_CATEGORY = [
    {
        title: "Frontend",
        icon: Code2,
        description: "Crafting beautiful, responsive user interfaces",
        skills: [
            { name: "React", level: 90, color: "bg-blue-500" },
            { name: "TypeScript", level: 90, color: "bg-blue-600" },
            { name: "Next.js", level: 88, color: "bg-gray-800" },
            { name: "Tailwind CSS", level: 92, color: "bg-cyan-600" },
            { name: "Node.js", level: 90, color: "bg-pink-600" },

        ],
    },

    {
        title: "Backend",
        icon: Server,
        description: "Building robust server-side solutions",
        skills: [
            { name: "Node.js", level: 90, color: "bg-green-600 " },
            { name: "Express.js", level: 88, color: "bg-gray-700 " },
            { name: "REST APIs", level: 92, color: "bg-green-500 " },
        ]
    },

    {
        title: "Database",
        icon: Database,
        description: "Managing and optimizing data storage",
        skills: [
            { name: "MongoDB", level: 88, color: "bg-green-600" },
            { name: "Firebase", level: 88, color: "bg-yellow-600" },

        ],
    },

    {
        title: "DevOps",
        icon: Cloud,
        description: "Deploying and scaling application",
        skills: [
            { name: "AWS", level: 78, color: "bg-orange-600" }
        ],
    },

];

export const TECH_STACK = [
    "HTML",
    "CSS",
    "Javascript",
];

export const STATS = [

    { number: "50", label: "Projects Completed" },
    { number: "3+", label: "Years Experience" },
    { number: "20", label: "Technologies" },
    { number: "100", label: "Client Satisfaction" },

];

export const PROJECTS = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce solution with advanced filtering, payment integration, and real-time inventory",
        image: PROJECT_IMG_1,
        tags: ["React", "Tailwind CSS ", "Framer Motion"],
        liveUrl: "#",
        githubUrl: "#",
        featured: false,
        category: "Full-stack",
    },
    {
        id: 2,
        title: "Todo-List",
        description: "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
        image: PROJECT_IMG_2,
        tags: ["React", "HTML", "CSS"],
        githubUrl: "#",
        featured: true,
        category: "Full-Stack",
    },
    {
        id: 3,
        title: "Netflix Clone",
        description: "dddddddddddddddddddddddddd",
        image: PROJECT_IMG_3,
        tags: ["React, html, css"],
        category: "Web App"
    }


];

export const JOURNEY_STEPS = [
    {
        year: "2025",
        title: "Started Coding Journey",
        company: "Self-taught",
        description:
            ">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",
        icon: Code2,
        color: "bg-blue-500",

    },

];

export const PASSIONS = [
    {
        icon: Heart,
        title: "User Experience",
        description: ">>>>>>>>>>>>>>>>>"

    },
    {
        icon: Coffee,
        title: "Problem Solving",
        description: ">>>>>>>>>>>>>>>>"
    },
    {
        icon: BookOpen,
        title: "Continuous Learning",
        description: "<<<<<<<<<<<<<<<<<<",

    },
];

export const SOCIAL_LINKS = [
    {
        name: "Github",
        icon: FiGithub,
        url: "#",
        color: "hover:text-blue-400",
        bgColor: "hover:bg-blue-500/10",
    },
    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "#",
        color: "hover:text-blue-400",
        bgColor: "hover:bg-blue-500/10",
    },
    {
        name: "Twitter",
        icon: FiX,
        url: "#",
        color: "hover:text-sky-400",
        bgColor: "hover:bg-sky-500/10",

    },
    {
        name: "Email",
        icon: Mail,
        url: "#",
        color: "hover:text-green-400",
        bgColor: "hover:bg-green-500/10",
    },
];

export const CONTACT_INFO = [
    {
        icon: MapPin,
        label: "Location",
        value: "San Francisco, CA",
    },
    {
        icon: Mail,
        label: "Email",
        value: "",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+1 (333) 123-4567"
    },
];
