# Professional Portfolio Website — TICT2252 (System Analysis & Design)

A modular, responsive undergraduate portfolio website built with **React**, **Vite**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Theme
- Primary: `#35006F`
- Dusty lilac: `#B8A2C8` at 20% over white for the page, 30% for section bands
- Accent: `#F000D8` for hairlines and indicators only
- Body text: `#51445E`
- Headings: Playfair Display. Interface: Manrope.

## Folder Structure

```text
├── docs/                  # SAD report outline, diagrams, and test notes
├── public/
│   ├── documents/         # CV PDF (CV_Placeholder.pdf)
│   └── images/            # Portrait & project screenshots
├── src/
│   ├── assets/            # Static SVG emblems and brand assets
│   ├── components/        # Reusable UI, layout, project, and CV modal components
│   ├── data/
│   │   └── portfolioData.js  # Centralized portfolio content store
│   ├── sections/          # All 7 portfolio page sections
│   ├── styles/
│   │   └── global.css     # Theme CSS variables, typography, focus & container rules
│   ├── utils/             # Framer Motion presets
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start Vite development server
npm run build    # Build production bundle in dist/
npm run preview  # Preview production build locally
```

## Updating Content

Edit `src/data/portfolioData.js` to replace all `[PLACEHOLDER: ...]` entries with your verified details, and replace `public/documents/CV_Placeholder.pdf` and `public/images/` with your actual CV PDF and screenshots.

## Third-Party Libraries & Attributions
- React (`react`, `react-dom`)
- Vite (`vite`, `@vitejs/plugin-react`)
- Tailwind CSS (`tailwindcss`, `postcss`, `autoprefixer`)
- Framer Motion (`framer-motion`)
- Lucide React (`lucide-react`)
- Google Fonts (*Poppins* & *Inter*)
