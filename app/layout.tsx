import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profileData } from "@/data/profile";

export const viewport: Viewport = {
  themeColor: "#060907",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anto-jerome-portfolio.vercel.app"),
  title: `${profileData.name} | Software Engineer & Full-Stack Developer`,
  description: `${profileData.name} - Software Engineer & Full-Stack Developer specializing in backend engineering, real-time AI/computer vision architectures, and cybersecurity.`,
  keywords: [
    "Anto Jerome A",
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Developer",
    "AI/ML Developer",
    "Computer Vision",
    "YOLOv8",
    "FastAPI",
    "Next.js",
    "Java",
    "Python",
    "TypeScript",
    "PostgreSQL",
    "Chennai Developer",
  ],
  authors: [{ name: profileData.name, url: "https://github.com" }],
  creator: profileData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://anto-jerome-portfolio.vercel.app",
    title: `${profileData.name} | Software Engineer & Full-Stack Developer`,
    description: profileData.tagline,
    siteName: `${profileData.name} Portfolio`,
    images: [
      {
        url: "/anto-profile.jpeg",
        width: 800,
        height: 800,
        alt: profileData.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} | Software Engineer & Full-Stack Developer`,
    description: profileData.tagline,
    images: ["/anto-profile.jpeg"],
  },
  icons: {
    icon: "/anto-profile.jpeg",
    apple: "/anto-profile.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: profileData.title,
    email: profileData.email,
    telephone: profileData.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "India",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "St. Joseph's College of Engineering",
    },
    knowsAbout: [
      "Backend Architecture",
      "FastAPI",
      "Next.js",
      "Computer Vision",
      "YOLOv8",
      "Java",
      "Python",
      "Cybersecurity",
      "PostgreSQL",
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#060907] text-[#e4eee6] antialiased selection:bg-emerald-900 selection:text-emerald-200">
        <Navbar />
        <main className="relative min-h-[calc(100vh-80px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
