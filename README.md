# Anto Jerome A — Software Engineer & Full-Stack Developer Portfolio

A modern, production-grade developer portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and an **Interactive Linux Workstation Terminal Emulator**.

---

## 🚀 Overview

This portfolio showcases the engineering work, system architectures, and technical background of **Anto Jerome A**, including:

- **Sentinel AI**: AI-powered multi-camera surveillance system with YOLOv8 object detection, zone threat analysis, RTSP video streaming, and async WebSocket alerts.
- **DeepSea AI**: Environmental DNA (eDNA) bioinformatics platform leveraging hybrid CNN + BiLSTM deep learning models and PostGIS spatial mapping.
- **Industry Experience**: Software Developer Intern at Smartail Pvt. Ltd., engineering reusable mathematical AST parsers and expression evaluation routines.
- **Achievements**: 1st Place Winner at Make-a-thon 3.0 (outperforming 100+ teams), Mapathon 2025 GIS recognition, and StartupTN Smart Card recipient.
- **Interactive Terminal**: An integrated Linux workstation terminal emulator enabling recruiters and engineers to explore files, run simulated diagnostics (`neofetch`, `projects`, `skills`), and download the verified resume.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Deployment**: [Vercel](https://vercel.com/) (Single repository, zero-config deployment)

---

## 📁 Project Structure

```text
portfolio/
├── app/
│   ├── layout.tsx            # Root layout with fonts, metadata, OpenGraph, JSON-LD
│   ├── page.tsx              # Main high-impact portfolio page
│   ├── projects/
│   │   └── page.tsx          # Deep-dive project specifications & topology
│   ├── experience/
│   │   └── page.tsx          # Career history & academic coursework
│   ├── contact/
│   │   └── page.tsx          # Standalone contact portal
│   ├── api/
│   │   └── contact/
│   │       └── route.ts      # Contact form Route Handler with bot protection
│   ├── globals.css           # Tailwind & terminal glow styles
│   ├── robots.ts             # SEO robots rules
│   └── sitemap.ts            # Dynamic sitemap generator
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Responsive header with mobile drawer & terminal trigger
│   │   └── Footer.tsx        # Developer footer with socials and status
│   ├── sections/
│   │   ├── Hero.tsx          # Dynamic hero banner with CTAs and verified photo
│   │   ├── About.tsx         # Engineering narrative and focus areas
│   │   ├── Skills.tsx        # Categorized skill matrix with interactive filter
│   │   ├── Projects.tsx      # Sentinel AI and DeepSea AI cards & pipelines
│   │   ├── Experience.tsx    # Smartail internship timeline & AST parsing impact
│   │   ├── Achievements.tsx  # Hackathons, competitions & certifications
│   │   └── Contact.tsx       # Contact portal & direct communication channels
│   ├── terminal/
│   │   ├── TerminalModal.tsx # Expandable terminal overlay
│   │   ├── TerminalWidget.tsx# Fully featured interactive terminal emulator
│   │   └── terminalCommands.ts# Preserved terminal commands (neofetch, cat, guide)
│   └── ui/
│       ├── Badge.tsx         # Reusable skill & status badges
│       ├── Button.tsx        # Accessible interactive buttons
│       ├── Card.tsx          # Glassmorphic card containers
│       └── SectionHeading.tsx# Standardized section headings
│
├── data/
│   ├── profile.ts            # Typed developer profile data
│   ├── projects.ts           # Project details, architectures, and dataflows
│   ├── experience.ts         # Internship and education records
│   ├── skills.ts             # Technical skills matrix
│   └── achievements.ts       # Competitions and certifications
│
├── lib/
│   ├── utils.ts              # ClassName merge utilities
│   └── types.ts              # TypeScript interface definitions
│
├── public/
│   ├── anto-profile.jpeg     # Profile photograph
│   └── Anto_Jerome_A_Resume.pdf # Official PDF resume
│
├── .env.example              # Environment variables template
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind theme extensions
└── tsconfig.json             # TypeScript compiler settings
```

---

## 💻 Local Development

### 1. Clone the repository
```bash
git clone <repository-url>
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Build

To test and create an optimized production build locally:

```bash
npm run build
npm run start
```

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local` (optional, the portfolio works out of the box with zero required environment variables):

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public canonical site URL for SEO metadata | `https://anto-jerome-portfolio.vercel.app` |
| `CONTACT_EMAIL_RECEIVER` | Destination email address for `/api/contact` | `aantojerome@gmail.com` |
| `RESEND_API_KEY` | (Optional) Resend API key for automated email delivery | `none` |

---

## 🚢 Deployment to Vercel (Recommended)

This portfolio is structured for **zero-config single-project deployment** on Vercel:

1. Push this repository to your **GitHub** account:
   ```bash
   git add .
   git commit -m "feat: upgrade portfolio to Next.js 15 App Router"
   git push origin master
   ```

2. Visit **[vercel.com](https://vercel.com/)** and log in with GitHub.
3. Click **"Add New Project"** and import the `portfolio` repository.
4. Framework Preset will be automatically detected as **Next.js**.
5. Click **"Deploy"**.

Your portfolio will build and deploy in seconds on high-speed global edge networks.

---

## 📄 License

MIT License — Copyright (c) Anto Jerome A.
