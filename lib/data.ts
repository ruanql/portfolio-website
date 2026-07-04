import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import rmtdevImg from "@/public/rmtdev.png";
import wordanalyticsImg from "@/public/wordanalytics.png";
import { time } from "console";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Senior Software Engineer",
    location: "Luizalabs, São Paulo, SP",
    description:
      "Focus on system scalability and performance, optimizing code and choosing appropriate tools and architectures to support growing demand. Develop and implement monitoring and diagnostic systems to anticipate and resolve issues, including real-time monitoring, metrics, and logging tools. Lead incident response, identifying root causes and developing solutions to prevent recurrence. Collaborate closely with software development, operations, and security teams to ensure system reliability, security, and scalability.",
    icon: React.createElement(FaReact),
    date: "May 2024 - Present",
  },
  {
    title: "Senior Software Engineer",
    location: "Datum, Porto Alegre, RS",
    description:
      "Full-stack development of web applications for client Getnet pagonext. Implementation of advanced features using Node, TypeScript, React, MaterialUI, BFF, TDD, Microservices, Jenkins and Git Flow.",
    icon: React.createElement(CgWorkAlt),
    date: "May 2023 - Apr 2024",
  },
  {
    title: "Software Developer",
    location: "Amdocs, São Carlos, SP",
    description:
      "Development of high-quality digital products and web applications using React, Redux, Vue.js, SASS, Node.js, TypeScript, API integration, test automation (Cypress), CI/CD and agile methodologies.",
    icon: React.createElement(FaReact),
    date: "Jun 2021 - May 2023",
  },
  {
    title: "Frontend Developer",
    location: "Agência Poussée, São Paulo, SP",
    description:
      "Development of digital products with HTML, CSS, JavaScript, React, Vue, PHP and WordPress. Worked closely with designers and PMs, accessibility, SEO, Google Analytics and version control with Git.",
    icon: React.createElement(CgWorkAlt),
    date: "May 2019 - May 2021",
  },
  {
    title: "Full Stack Developer (Freelancer)",
    location: "São Paulo, SP",
    description:
      "Creation of landing pages, web pages, chatbots, email marketing, SEO maintenance, interface development, and use of cloud platforms (AWS, Azure, Google Cloud).",
    icon: React.createElement(FaReact),
    date: "May 2018 - Apr 2019",
  },
  {
    title: "Intern",
    location: "Agência João de Barro, Brotas, SP",
    description:
      "Internship in frontend development, creating landing pages, forms, chatbots and email marketing. Improved programming skills and learned new technologies.",
    icon: React.createElement(LuGraduationCap),
    date: "Aug 2017 - Jan 2018",
  },
] as const;

export const projectsData = [
  {
    title: "CorpComment",
    description:
      "I worked as a full-stack developer on this startup project for 2 years. Users can give public feedback to companies.",
    tags: ["React", "Next.js", "MongoDB", "Tailwind", "Prisma"],
    imageUrl: corpcommentImg,
  },
  {
    title: "rmtDev",
    description:
      "Job board for remote developer jobs. I was the front-end developer. It has features like filtering, sorting and pagination.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", "Redux"],
    imageUrl: rmtdevImg,
  },
  {
    title: "Word Analytics",
    description:
      "A public web app for quick analytics on text. It shows word count, character count and social media post limits.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: wordanalyticsImg,
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "Prisma",
  "MongoDB",
  "Redux",
  "GraphQL",
  "Apollo",
  "Express",
  "PostgreSQL",
  "Python",
  "Django",
  "Framer Motion",
] as const;
