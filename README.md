# ⚡ Mohamed Ashraf — Developer Portfolio

![Next.js 16](https://img.shields.io/badge/Next.js-16.3.7-black?style=for-the-badge&logo=next.js)
![React 19](https://img.shields.io/badge/React-19.2.8-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A high-performance, responsive, and minimalist developer portfolio built for **Mohamed Ashraf** — Software Engineer specializing in **Full-Stack Development, Systems Programming, and High-Performance Backend Architecture**. 

Designed with modern UI/UX principles, glassmorphism, interactive CLI terminal emulation, and structured architectural deep-dives for engineering projects.

---

## 🚀 Live Demo & Repository
- **GitHub Repository**: [MohamedAshrf6623/portfolio](https://github.com/MohamedAshrf6623/portfolio)

---

## ✨ Features & Highlights

- **🖥️ Interactive CLI Terminal Simulator (`TerminalWidget.tsx`)**: An embedded interactive Unix-style shell that supports commands like `help`, `about`, `skills`, `projects`, `contact`, `clear`, `whoami`, `sudo`, and `history`.
- **🏗️ Structured Project Technical Deep-Dives**: Detailed breakdowns for full-stack and low-level projects, complete with code snippets, architecture summaries, and technical decision rationale.
- **✨ Scroll-Triggered Reveal Animations (`Reveal.tsx`)**: Lightweight, smooth entry animations using the native JavaScript `IntersectionObserver` API without heavy third-party animation libraries.
- **🎨 Glassmorphism & Dark Aesthetic**: Modern dark mode UI with sleek gradients, subtle glowing effects, backdrop blur, custom CSS scrollbars, and fine typography powered by Geist fonts.
- **📱 Floating Pill Navigation & Mobile Dock (`PillNav.tsx` & `MobileDock.tsx`)**: Dynamic navigation bar with active-section tracking and an optimized mobile quick-access dock.
- **📧 Quick Email Copy Utility (`CopyEmailButton.tsx`)**: Interactive click-to-copy button with instant visual feedback and tooltip notifications.
- **🔍 Automated SEO & Metadata**: Dynamically generated `sitemap.ts` and `robots.ts` routes, OpenGraph metadata, structured headings, and semantic HTML5 elements.

---

## 🛠️ Tech Stack

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16 (App Router)](https://nextjs.org/) | Server Components, file-based routing, and optimized builds |
| **UI Library** | [React 19](https://react.dev/) | Concurrent rendering and modern hook patterns |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict static typing and comprehensive data interfaces |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | PostCSS utility engine, CSS variables, glassmorphism |
| **Icons** | [Lucide React](https://lucide.dev/) | Clean, lightweight SVG icon system |
| **Font Optimization** | `next/font` (Geist) | Automatic font preloading and zero layout shifts |

---

## 📐 Architecture & Design Patterns

The codebase is engineered following solid software design principles to ensure maintainability, scalability, and high performance.

```
                  +-----------------------------------+
                  |        Next.js App Router         |
                  |     (Server-Side Rendering)       |
                  +-----------------------------------+
                                    |
            +-----------------------+-----------------------+
            |                                               |
+-----------------------+                       +-----------------------+
|  Static Content Data  |                       |  Interactive Clients  |
|  (Single Source Truth)|                       |  ("use client" Leaves)|
|   src/data/*.ts       |                       |  src/components/*     |
+-----------------------+                       +-----------------------+
            |                                               |
            +-----------------------+-----------------------+
                                    |
                  +-----------------------------------+
                  |   Theme Provider & State Layer    |
                  |     (Context API / Hooks)         |
                  +-----------------------------------+
```

### 1. **Server & Client Component Separation (App Router Pattern)**
To maximize performance and minimize bundle size, pages (`src/app/page.tsx`, `layout.tsx`) run as **Next.js Server Components** by default. Interactive UI widgets (terminal, theme toggle, copy buttons, modal drawers) are strictly isolated as Client Components using `"use client"`.

### 2. **Data-Driven Architecture (Single Source of Truth)**
All domain data (Projects, Experience, Education, Skills, Profile details) is decoupled from UI presentation components and centralized inside strongly-typed modules:
- `src/types/index.ts`: Interfaces (`Project`, `ExperienceItem`, `SkillCategory`, `EducationInfo`).
- `src/data/profile.ts`: Professional resume data, bio, focus areas, and skill sets.
- `src/data/projects.ts`: Project showcases with architectural summaries, technical deep-dives, and code snippets.

### 3. **Provider Pattern (Global State Management)**
The application state for visual themes (dark mode) is encapsulated using the React Context API (`src/components/common/ThemeContext.tsx`). This allows any component to consume and toggle theme preferences seamlessly.

### 4. **Observer Pattern (Scroll Reveal Animations)**
Instead of importing heavy animation dependencies, section entry animations utilize `src/components/common/Reveal.tsx`, which wraps `IntersectionObserver`. Elements animate only when they enter the user's viewport, saving memory and CPU execution cycles.

### 5. **Command Pattern (CLI Terminal Engine)**
`src/components/home/TerminalWidget.tsx` implements a lightweight command interpreter. User input is parsed into commands and arguments, executing mapped actions (listing skills, showing contact info, clearing output, browsing history) with zero external terminal libraries.

---

## 📂 Project Directory Structure

```
.
├── src/
│   ├── app/                    # Next.js App Router pages and metadata routes
│   │   ├── globals.css         # Tailwind v4 imports, custom utilities, theme tokens
│   │   ├── layout.tsx          # Root layout with ThemeProvider and Global Navigation
│   │   ├── page.tsx            # Main Portfolio Landing Page
│   │   ├── robots.ts           # Dynamic robots.txt generation
│   │   └── sitemap.ts          # Dynamic sitemap.xml generation
│   ├── components/
│   │   ├── common/             # Reusable UI primitives
│   │   │   ├── Badge.tsx               # Tech stack tags & category pills
│   │   │   ├── CopyEmailButton.tsx     # Clipboard email copier
│   │   │   ├── Header.tsx              # Main navigation header
│   │   │   ├── Icons.tsx               # Custom SVG icons
│   │   │   ├── MobileDock.tsx          # Mobile navigation dock
│   │   │   ├── PillNav.tsx             # Floating pill navbar
│   │   │   ├── Reveal.tsx              # IntersectionObserver scroll reveal
│   │   │   ├── ScrollProgressBar.tsx   # Top page scroll progress bar
│   │   │   ├── SectionHeading.tsx      # Unified section titles
│   │   │   ├── SocialSidebar.tsx       # Floating social links bar
│   │   │   └── ThemeContext.tsx        # Light/Dark mode state provider
│   │   ├── home/               # Section-specific components
│   │   │   ├── Hero.tsx                # Hero section with headline & quick links
│   │   │   ├── AboutSection.tsx        # Bio & technical summary
│   │   │   ├── TechnicalFocus.tsx      # Core architectural competencies
│   │   │   ├── ExperienceSection.tsx   # Work experience timeline
│   │   │   ├── ProjectsSection.tsx     # Featured projects grid
│   │   │   ├── SkillsSection.tsx       # Grouped technical skills
│   │   │   ├── EducationSection.tsx    # Academic background & certifications
│   │   │   ├── ContactSection.tsx      # Get in touch & footer links
│   │   │   └── TerminalWidget.tsx      # Interactive Linux terminal widget
│   │   └── projects/           # Detailed project view components
│   ├── data/                   # Data layer (Single Source of Truth)
│   │   ├── profile.ts          # Personal info, education, skills, experience
│   │   └── projects.ts         # Portfolio projects with deep-dive technical data
│   └── types/                  # TypeScript Interfaces & Types
│       └── index.ts            # Type definitions across the app
├── public/                     # Static assets (images, favicon, assets)
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Project dependencies and scripts
└── README.md                   # Project documentation
```

---

## ⚙️ Getting Started (Local Setup)

### Prerequisites
- **Node.js**: `v18.17.0` or higher
- **Package Manager**: `npm`, `yarn`, `pnpm`, or `bun`

### 1. Clone the repository
```bash
git clone https://github.com/MohamedAshrf6623/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for production
```bash
npm run build
npm run start
```

---

## 🎨 Customization Guide

- **Personal Information**: Edit `src/data/profile.ts` to update bio, social links, work experience, education, and skills.
- **Projects**: Edit `src/data/projects.ts` to add or modify projects, code snippets, architectural breakdowns, and demo links.
- **Styling**: Customize color themes, glassmorphism tokens, and keyframe animations in `src/app/globals.css`.

---

## 👨‍💻 Author

**Mohamed Ashraf**  
*Software Engineer | Full-Stack & Systems Developer*

- 🌐 **Portfolio**: [Mohamed Ashraf Portfolio](https://github.com/MohamedAshrf6623/portfolio)
- 🐙 **GitHub**: [@MohamedAshrf6623](https://github.com/MohamedAshrf6623)
- 💼 **LinkedIn**: [Mohamed Ashraf](https://www.linkedin.com/in/mohamed-ashraf-w12345/)
- 📧 **Email**: [mohamed.ashraf.w12345@gmail.com](mailto:mohamed.ashraf.w12345@gmail.com)

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).
