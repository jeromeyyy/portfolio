import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { experienceData, educationData } from "@/data/experience";
import { skillCategories } from "@/data/skills";
import { achievementsData, certificationsData } from "@/data/achievements";

export interface TerminalOutputLine {
  id: string;
  type: "command" | "output" | "error" | "success" | "ascii" | "info" | "boot";
  text: string;
}

export function executeCommand(
  rawInput: string,
  cwd: string
): { lines: TerminalOutputLine[]; newCwd?: string } {
  const text = rawInput.trim();
  if (!text) return { lines: [] };

  const parts = text.split(" ");
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);

  const makeLine = (
    text: string,
    type: TerminalOutputLine["type"] = "output"
  ): TerminalOutputLine => ({
    id: Math.random().toString(36).substring(2, 9),
    type,
    text,
  });

  switch (command) {
    case "help":
      return {
        lines: [
          makeLine("AVAILABLE COMMANDS:", "info"),
          makeLine("  guide             - Interactive portfolio tour & highlights"),
          makeLine("  neofetch / profile- System specs & developer summary"),
          makeLine("  projects          - List featured software engineering projects"),
          makeLine("  skills            - Display categorized technical skill matrix"),
          makeLine("  experience        - View internship & work history"),
          makeLine("  education         - View academic background and CGPA"),
          makeLine("  achievements      - View hackathons, competitions & awards"),
          makeLine("  certifications    - List verified technical certifications"),
          makeLine("  contact           - View developer contact details"),
          makeLine("  download resume   - Download Anto's verified PDF resume"),
          makeLine("  ls / cd / pwd     - Filesystem navigation simulation"),
          makeLine("  cat <file>        - Read file content"),
          makeLine("  clear             - Clear terminal screen"),
          makeLine("  whoami / date     - Shell utilities"),
          makeLine("  matrix / coffee   - Easter eggs"),
        ],
      };

    case "guide":
      return {
        lines: [
          makeLine("==================================================", "info"),
          makeLine(`🚀 WELCOME TO ${profileData.name.toUpperCase()}'S WORKSTATION`, "success"),
          makeLine("==================================================", "info"),
          makeLine("1. Run 'projects' to inspect Sentinel AI & DeepSea AI architectures."),
          makeLine("2. Run 'skills' to view backend, AI/ML, and cybersecurity toolsets."),
          makeLine("3. Run 'experience' to review Smartail Pvt. Ltd. internship impact."),
          makeLine("4. Run 'achievements' to see Make-a-thon 1st place and StartupTN awards."),
          makeLine("5. Run 'download resume' to retrieve the official resume PDF."),
          makeLine(""),
          makeLine("Tip: You can also use standard Linux commands like 'ls', 'cat', 'pwd'."),
        ],
      };

    case "neofetch":
    case "profile":
      return {
        lines: [
          makeLine(
            `
        .--.                          ${profileData.username}@portfolio
       |o_o |                         -------------------------
       |:_/ |                         Host: ANTO-JEROME-A
      //   \\ \\                        OS: Ubuntu 24.04 LTS (Next.js 15)
     (|     | )                       Role: ${profileData.roles[0]}
    /'\\_   _/\`\\                      Specialty: AI/ML & Backend Systems
    \\___)=(___/                      Education: B.Tech IT (CGPA 7.92/10)
                                      Competitions: 1st Place (Make-a-thon)
                                      Status: ${profileData.status}
            `,
            "ascii"
          ),
        ],
      };

    case "projects":
      return {
        lines: [
          makeLine("FEATURED PROJECTS:", "info"),
          ...projectsData.flatMap((p) => [
            makeLine(`▶ ${p.title} (${p.category})`, "success"),
            makeLine(`  Summary: ${p.subtitle}`),
            makeLine(`  Tech: ${p.technologies.join(" | ")}`),
            makeLine(`  Highlights: ${p.keyFeatures.slice(0, 2).join(" • ")}`),
            makeLine(""),
          ]),
          makeLine("Tip: Try 'cat projects/sentinel-ai' for deep architecture details."),
        ],
      };

    case "skills":
      return {
        lines: [
          makeLine("TECHNICAL SKILLS MATRIX:", "info"),
          ...skillCategories.flatMap((cat) => [
            makeLine(`• ${cat.title.toUpperCase()}`, "success"),
            makeLine(`  ${cat.skills.map((s) => `${s.name} (${s.level})`).join("  •  ")}`),
            makeLine(""),
          ]),
        ],
      };

    case "experience":
      return {
        lines: [
          makeLine("WORK & INTERNSHIP EXPERIENCE:", "info"),
          ...experienceData.flatMap((exp) => [
            makeLine(`🏢 ${exp.company} — ${exp.role}`, "success"),
            makeLine(`  Location: ${exp.location} | Period: ${exp.period}`),
            ...exp.responsibilities.map((r) => makeLine(`  - ${r}`)),
            makeLine(`  Impact: ${exp.impact}`),
            makeLine(`  Tech: ${exp.technologies.join(", ")}`),
            makeLine(""),
          ]),
        ],
      };

    case "education":
      return {
        lines: [
          makeLine("EDUCATION BACKGROUND:", "info"),
          ...educationData.flatMap((edu) => [
            makeLine(`🎓 ${edu.institution}`, "success"),
            makeLine(`  ${edu.degree} in ${edu.field}`),
            makeLine(`  Duration: ${edu.period} | Score: ${edu.grade}`),
            makeLine(""),
          ]),
        ],
      };

    case "achievements":
      return {
        lines: [
          makeLine("ACHIEVEMENTS & AWARDS:", "info"),
          ...achievementsData.flatMap((ach) => [
            makeLine(`🏆 ${ach.title}`, "success"),
            makeLine(`  Issuer: ${ach.issuer} (${ach.year})`),
            makeLine(`  Details: ${ach.description}`),
            makeLine(""),
          ]),
        ],
      };

    case "certifications":
      return {
        lines: [
          makeLine("VERIFIED CERTIFICATIONS:", "info"),
          ...certificationsData.map((c) =>
            makeLine(`📜 ${c.name} - Issued by ${c.issuer} (${c.topic})`, "success")
          ),
        ],
      };

    case "contact":
      return {
        lines: [
          makeLine("CONTACT & CONNECTIVITY:", "info"),
          makeLine(`  Email:    ${profileData.email}`),
          makeLine(`  Phone:    ${profileData.phone}`),
          makeLine(`  Location: ${profileData.location}`),
          makeLine(`  GitHub:   ${profileData.socials.github}`),
          makeLine(`  LinkedIn: ${profileData.socials.linkedin}`),
        ],
      };

    case "download":
      if (args[0]?.toLowerCase() === "resume") {
        if (typeof window !== "undefined") {
          const a = document.createElement("a");
          a.href = profileData.resumeUrl;
          a.download = "Anto_Jerome_A_Resume.pdf";
          a.click();
        }
        return {
          lines: [
            makeLine("✓ Downloading Anto_Jerome_A_Resume.pdf...", "success"),
          ],
        };
      }
      return {
        lines: [makeLine("Usage: download resume", "error")],
      };

    case "pwd":
      return { lines: [makeLine(cwd)] };

    case "whoami":
      return { lines: [makeLine(profileData.username)] };

    case "date":
      return { lines: [makeLine(new Date().toString())] };

    case "ls":
      return {
        lines: [
          makeLine("about.txt      skills.txt      experience.txt"),
          makeLine("projects/      education.txt   achievements.txt"),
          makeLine("contact.txt    resume.pdf      sentinel-ai.arch"),
        ],
      };

    case "cat": {
      const target = args[0]?.toLowerCase() || "";
      if (!target) return { lines: [makeLine("cat: missing file operand", "error")] };

      if (target.includes("about")) {
        return { lines: [makeLine(profileData.bio)] };
      }
      if (target.includes("sentinel")) {
        const p = projectsData.find((proj) => proj.slug === "sentinel-ai");
        return {
          lines: [
            makeLine(`=== ${p?.title} ===`, "info"),
            makeLine(p?.description || ""),
            makeLine(p?.architecture.diagram || "", "ascii"),
          ],
        };
      }
      if (target.includes("deepsea")) {
        const p = projectsData.find((proj) => proj.slug === "deepsea-ai");
        return {
          lines: [
            makeLine(`=== ${p?.title} ===`, "info"),
            makeLine(p?.description || ""),
            makeLine(p?.architecture.diagram || "", "ascii"),
          ],
        };
      }
      if (target.includes("contact")) {
        return {
          lines: [
            makeLine(`Email: ${profileData.email}`),
            makeLine(`Phone: ${profileData.phone}`),
            makeLine(`Location: ${profileData.location}`),
          ],
        };
      }
      if (target.includes("skill")) {
        return {
          lines: skillCategories.map((c) =>
            `${c.title}: ${c.skills.map((s) => s.name).join(", ")}`
          ).map((t) => makeLine(t)),
        };
      }
      return {
        lines: [makeLine(`cat: ${target}: No such file or directory`, "error")],
      };
    }

    case "coffee":
      return {
        lines: [
          makeLine("☕ Brewing fresh coffee... [##########] 100%", "success"),
          makeLine("Statistically, a high-performance backend solution is now ready!"),
        ],
      };

    case "matrix":
      return {
        lines: [
          makeLine(`Wake up, ${profileData.name}. The terminal has you...`, "ascii"),
        ],
      };

    case "fortune":
      return {
        lines: [
          makeLine('"The best systems are built with clarity, security, and purpose."'),
        ],
      };

    case "uname":
      return {
        lines: [
          makeLine("Linux portfolio 6.8.0-anto-kernel x86_64 GNU/Linux"),
        ],
      };

    default:
      return {
        lines: [
          makeLine(
            `command not found: ${command}. Type 'help' or 'guide' for available commands.`,
            "error"
          ),
        ],
      };
  }
}
