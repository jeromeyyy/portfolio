import { SkillCategory } from "@/lib/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages used for backend services, algorithms, and full-stack development",
    skills: [
      { name: "Java", level: "Advanced" },
      { name: "Python", level: "Advanced" },
      { name: "TypeScript", level: "Proficient" },
      { name: "JavaScript", level: "Proficient" },
      { name: "SQL", level: "Advanced" },
      { name: "HTML5 / CSS3", level: "Proficient" },
    ],
  },
  {
    title: "Backend & API Engineering",
    description: "Architectures, protocols, and frameworks for high-throughput distributed services",
    skills: [
      { name: "RESTful API Design", level: "Advanced" },
      { name: "FastAPI", level: "Proficient" },
      { name: "Node.js", level: "Proficient" },
      { name: "Express.js", level: "Proficient" },
      { name: "HTTP / WebSockets", level: "Advanced" },
      { name: "JSON Processing / AST", level: "Advanced" },
      { name: "Authentication & Sessions", level: "Proficient" },
    ],
  },
  {
    title: "AI, ML & Computer Vision",
    description: "Deep learning models, inference optimization, and computer vision pipelines",
    skills: [
      { name: "YOLOv8", level: "Advanced" },
      { name: "OpenCV", level: "Advanced" },
      { name: "Computer Vision", level: "Advanced" },
      { name: "CNN Architectures", level: "Proficient" },
      { name: "BiLSTM Networks", level: "Proficient" },
      { name: "RTSP Video Pipelines", level: "Advanced" },
      { name: "Deep Learning", level: "Proficient" },
    ],
  },
  {
    title: "Databases & Storage",
    description: "Relational, spatial, and document data persistence systems",
    skills: [
      { name: "PostgreSQL", level: "Advanced" },
      { name: "PostGIS", level: "Proficient" },
      { name: "MongoDB", level: "Proficient" },
      { name: "SQL Query Optimization", level: "Advanced" },
      { name: "Data Modeling", level: "Advanced" },
    ],
  },
  {
    title: "Cybersecurity & Systems",
    description: "Security assessment, networking fundamentals, and operating systems",
    skills: [
      { name: "Network Security", level: "Proficient" },
      { name: "OWASP Top 10", level: "Proficient" },
      { name: "Burp Suite", level: "Intermediate" },
      { name: "Linux Administration", level: "Advanced" },
      { name: "Computer Networks", level: "Advanced" },
      { name: "Data Structures & Algorithms", level: "Advanced" },
    ],
  },
  {
    title: "DevOps, Cloud & Tools",
    description: "Infrastructure containerization, version control, and development workflows",
    skills: [
      { name: "Docker", level: "Proficient" },
      { name: "AWS", level: "Intermediate" },
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Vercel / Render", level: "Proficient" },
      { name: "VS Code", level: "Advanced" },
      { name: "Next.js", level: "Proficient" },
      { name: "Tailwind CSS", level: "Proficient" },
    ],
  },
];
