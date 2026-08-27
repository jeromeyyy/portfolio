import { ExperienceItem, EducationItem } from "@/lib/types";

export const experienceData: ExperienceItem[] = [
  {
    id: "smartail",
    role: "Software Developer Intern",
    company: "Smartail Pvt. Ltd.",
    location: "Chennai, India",
    period: "August 2025",
    type: "Internship",
    responsibilities: [
      "Designed, developed, and implemented a robust, reusable mathematical expression parser for the enterprise AI grading platform.",
      "Identified and resolved edge-case symbolic parsing failures involving multi-variable algebraic expressions, trigonometric functions, and deeply nested parenthetical formulas.",
      "Integrated structured token-processing and syntax tree validation routines into the core automated grading engine.",
      "Collaborated with senior software architects to improve grading execution speed and eliminate runtime evaluation regressions.",
    ],
    technicalContributions: [
      "Custom Abstract Syntax Tree (AST) token generation for non-standard mathematical syntax",
      "Robust error handling and syntax boundary checking preventing parser crashes",
      "Unit test harness covering 50+ complex mathematical edge cases",
    ],
    impact:
      "Significantly improved grading evaluation accuracy and reduced symbolic calculation failures across the automated grading platform.",
    technologies: [
      "Java",
      "Python",
      "Data Structures & Algorithms",
      "Token Processing",
      "AST Parsing",
      "REST APIs",
      "Git",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    institution: "St. Joseph's College of Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    period: "2023 - Present",
    grade: "CGPA: 7.92 / 10",
    location: "Chennai, India",
    highlights: [
      "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Operating Systems, Web Technologies",
      "Active participant in collegiate hackathons, technical symposia, and coding competitions",
      "Lead developer for team technical projects spanning AI and system design",
    ],
  },
  {
    institution: "St. Mary's Anglo Indian Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    field: "Computer Science & Mathematics",
    period: "Completed 2023",
    grade: "Score: 74%",
    location: "Chennai, India",
    highlights: [
      "Strong foundational coursework in Computer Science, Mathematics, and Physics",
      "Early programming fundamentals in C++ and Object-Oriented paradigms",
    ],
  },
];
