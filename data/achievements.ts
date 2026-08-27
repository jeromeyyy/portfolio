import { AchievementItem, CertificationItem } from "@/lib/types";

export const achievementsData: AchievementItem[] = [
  {
    id: "makeathon",
    title: "1st Place Winner — Make-a-thon 3.0",
    issuer: "Make-a-thon Organizing Committee",
    year: "2024 / 2025",
    description:
      "Led technical solution development and architecture design, outperforming 100+ competing engineering teams with an innovative software solution.",
    badge: "1st Place / 100+ Teams",
    iconName: "Trophy",
  },
  {
    id: "mapathon",
    title: "Notable Participant — Mapathon 2025",
    issuer: "Mapathon 2025 Evaluation Panel",
    year: "2025",
    description:
      "Selected as a standout innovator for presenting a high-impact Geographic Information System (GIS) and spatial mapping technical platform.",
    badge: "Selected Innovation",
    iconName: "MapPin",
  },
  {
    id: "startuptn",
    title: "StartupTN Smart Card Recipient",
    issuer: "StartupTN (Government of Tamil Nadu)",
    year: "2024 / 2025",
    description:
      "Formally recognized and awarded the StartupTN Smart Card for a validated, technically grounded startup venture concept.",
    badge: "Govt. Recognized Venture",
    iconName: "Award",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    name: "AWS Cloud 101",
    issuer: "Amazon Web Services (AWS)",
    topic: "Cloud Architecture, Compute, S3, IAM, Cloud Security",
  },
  {
    name: "Cisco Networking Certification",
    issuer: "Cisco",
    topic: "TCP/IP, Routing & Switching, Subnetting, Network Protocols",
  },
  {
    name: "NPTEL Systems Security",
    issuer: "NPTEL / IIT",
    topic: "Cryptographic Foundations, Memory Safety, Buffer Overflows, OS Security",
  },
];
