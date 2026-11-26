# 🚀 Aakif Ahamed - Personal Portfolio Website

A modern, responsive, and high-performance personal developer portfolio built for **Aakif Ahamed** (Computer Science Undergraduate & Aspiring Full-Stack Developer).

Built with **React 18, Vite, TypeScript, Tailwind CSS, and Framer Motion**, featuring a dark glassmorphism aesthetic with electric blue/cyan accents, smooth scrolling, and complete mobile responsiveness.

---

## 🌟 Features & Highlights

- **Hero Section**: Dynamic developer headline, availability badge, one-line tagline, quick social connects, and an interactive TypeScript developer profile terminal card.
- **About Me**: Narrative bio, 4 core capability pillars, quick metric badges, and developer avatar.
- **Skills Matrix**: Categorized tech stack (MERN Stack & MySQL featured), tabbed navigation (Full-Stack, Frontend, Backend & Databases, Tools & DevOps), and visual skill indicators.
- **Featured Projects**: 4 production-grade projects:
  - **DevConnect**: Full-stack MERN developer social & collaboration hub.
  - **InventoryPro**: Relational MySQL + Express warehouse & stock management system.
  - **NexusMart**: Modern MERN e-commerce storefront with cart & catalog filtering.
  - **TaskFlow**: Agile Kanban board with drag-and-drop workflow.
- **Education & Journey Timeline**: Academic qualifications, milestones, and hands-on specializations.
- **Interactive Contact**: Form with client-side validation, confetti animation on submission, one-click email copying, and direct links to GitHub & LinkedIn.
- **Theme Toggle**: Dark mode (default) and Light mode with persistent state saved in `localStorage`.
- **Accessibility & SEO**: Semantic HTML5 markup, Open Graph tags, Twitter Card tags, and high-contrast color scheme.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

---

## 🚀 Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 1. Clone or Open the Repository
```bash
cd c:\Users\USER\Desktop\MyPortfolio
```

### 2. Install Dependencies
```bash
npm install
```
*(On Windows systems with execution policies, run `npm.cmd install`)*

### 3. Run the Development Server
```bash
npm run dev
```
Open your browser and navigate to **`http://localhost:5173/`**.

### 4. Build for Production
```bash
npm run build
```
The compiled, minified static files will be placed into the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure

```text
MyPortfolio/
├── public/                 # Static assets & favicons
├── src/
│   ├── components/         # Modular React components
│   │   ├── About.tsx       # Bio, pillars & stats
│   │   ├── Contact.tsx     # Validated form & social channels
│   │   ├── Footer.tsx      # Footer, copyright & scroll-to-top
│   │   ├── Hero.tsx        # Hero banner & interactive code window
│   │   ├── Icons.tsx       # SVG vector icons (GitHub, LinkedIn)
│   │   ├── Navbar.tsx      # Sticky glass navigation & mobile drawer
│   │   ├── Projects.tsx    # Filterable project cards & links
│   │   ├── Skills.tsx      # Tabbed technical skills matrix
│   │   └── Timeline.tsx    # Academic & experience roadmap
│   ├── context/
│   │   └── ThemeContext.tsx # Dark/Light theme provider
│   ├── data/
│   │   └── portfolioData.ts # Centralized content data (Bio, Projects, Skills)
│   ├── types/
│   │   └── index.ts        # TypeScript data interfaces
│   ├── App.tsx             # Root application component
│   ├── index.css           # Tailwind CSS directives & custom glassmorphism styles
│   └── main.tsx            # React application entry point
├── index.html              # HTML shell & SEO meta tags
├── tailwind.config.js      # Tailwind theme configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite bundler configuration
└── package.json            # Project dependencies & scripts
```

---

## ✏️ How to Customize Your Portfolio

All personal information is decoupled and stored cleanly in **`src/data/portfolioData.ts`**:

1. **Update Personal Info & Socials**:
   Edit the `PERSONAL_INFO` object in [portfolioData.ts](file:///c:/Users/USER/Desktop/MyPortfolio/src/data/portfolioData.ts):
   - `name`, `role`, `tagline`, `shortBio`
   - `email`, `github`, `linkedin`, `location`

2. **Add or Modify Projects**:
   Update the `PROJECTS` array in [portfolioData.ts](file:///c:/Users/USER/Desktop/MyPortfolio/src/data/portfolioData.ts):
   - Add your live URLs, GitHub repositories, descriptions, and tech tags.

3. **Modify Skills**:
   Update `SKILL_CATEGORIES` in [portfolioData.ts](file:///c:/Users/USER/Desktop/MyPortfolio/src/data/portfolioData.ts) to reorder or add new tools and libraries.

---

## 🌐 Deployment Instructions

Because this portfolio is built as a static Single Page Application (SPA), it can be deployed for free on Vercel, Netlify, or GitHub Pages.

### Option A: Deploy to Vercel (Recommended)
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New > Project**.
3. Import your GitHub repository `MyPortfolio`.
4. Vercel automatically detects Vite:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your portfolio will be live with a free SSL certificate!

### Option B: Deploy to Netlify
1. Sign in to [Netlify](https://www.netlify.com/).
2. Click **Add new site > Import an existing project** and link your GitHub repo.
3. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
