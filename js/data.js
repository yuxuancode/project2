const PROJECTS_DATA = [
  {
    id: "portfolio-system",
    title: "Personal Portfolio Website",
    category: "Web Systems",
    description: "Responsive multi-page portfolio built with semantic HTML5, CSS Grid, and custom design tokens.",
    fullDetails: "Designed and engineered a modular portfolio hub featuring high-contrast dark surfaces, fluid typography, and zero-dependency responsive layouts tested across mobile, tablet, and desktop viewports.",
    image: "images/project-1.jpg",
    alt: "Minimalist dark-mode portfolio interface layout on desktop screen",
    tools: "HTML5, CSS Grid, Flexbox, Figma",
    year: "Fall 2026",
    highlights: [
      { label: "Role", value: "Web Developer" },
      { label: "Deliverable", value: "3-Page Web App" }
    ]
  },
  {
    id: "responsive-grid-kit",
    title: "Responsive Web Design",
    category: "UI Architecture",
    description: "Adaptive layout patterns that scale cleanly across mobile, tablet, and widescreen displays.",
    fullDetails: "Refactored rigid pixel-based containers into fluid fractional grids and flexible navigation bars, eliminating horizontal overflow and improving mobile tap-target spacing.",
    image: "images/project-2.jpg",
    alt: "Responsive layout wireframes across phone, tablet, and laptop frames",
    tools: "Bootstrap 6, CSS Variables",
    year: "Fall 2026",
    highlights: [
      { label: "Role", value: "UI Designer" },
      { label: "Deliverable", value: "Grid System" }
    ]
  },
  {
    id: "interactive-dom-kit",
    title: "Interactive Web Elements",
    category: "JavaScript",
    description: "Client-side state management, theme switching, and accessible modal dialogs in vanilla JS.",
    fullDetails: "Built keyboard-navigable UI controls including persistent theme toggles, live form character counters, and dynamic collection filtering without external frameworks.",
    image: "images/project-3.jpg",
    alt: "Interactive UI components showing dark mode switch and saved counter",
    tools: "JavaScript ES6+, DOM API",
    year: "Fall 2026",
    highlights: [
      { label: "Role", value: "Frontend Dev" },
      { label: "Deliverable", value: "DOM Scripts" }
    ]
  },
  {
    id: "highway-407-418-gis",
    title: "Highways 407 East & 418 Land-Cover Analysis",
    category: "Spatial Data",
    description: "Remote sensing analysis tracking NDVI vegetation and NDBI urban development changes (2014–2026).",
    fullDetails: "Processed multi-temporal Landsat imagery across a 12-year construction and post-opening timeline to quantify vegetation loss and impervious surface expansion within highway corridor buffers.",
    image: "images/project-4.jpg",
    alt: "Spatial analysis map showing NDVI and NDBI land-cover changes along Highways 407 East and 418",
    tools: "ArcGIS Pro, R, R Markdown",
    year: "Fall 2026",
    highlights: [
      { label: "Role", value: "GIS Analyst" },
      { label: "Deliverable", value: "Spatial Report" }
    ]
  },
  {
    id: "orbit-brand-guide",
    title: "ORBIT Brand Style Guide",
    category: "Visual Identity",
    description: "Vector logo system, color hierarchy, and typographic guidelines for a cloud collaboration platform.",
    fullDetails: "Created scalable geometric brand marks in Illustrator and compiled a multi-page digital design specification covering WCAG contrast ratios and spacing rules.",
    image: "images/project-5.jpg",
    alt: "ORBIT geometric vector logo and color palette swatch grid",
    tools: "Illustrator, InDesign, Figma",
    year: "Fall 2026",
    highlights: [
      { label: "Role", value: "Brand Designer" },
      { label: "Deliverable", value: "Style Guide" }
    ]
  },
  {
    id: "accessibility-audit",
    title: "Homepage Accessibility Audit",
    category: "UX Research",
    description: "Quantitative evaluation of WCAG contrast, landmark structure, and ARIA compliance across 20 sites.",
    fullDetails: "Conducted automated and manual keyboard audits using Google Lighthouse to categorize common structural barriers and propose actionable HTML/CSS remediations.",
    image: "images/project-6.jpg",
    alt: "Accessibility audit scorecard and semantic HTML landmark diagram",
    tools: "Lighthouse, WAVE, HTML5",
    year: "Summer 2026",
    highlights: [
      { label: "Role", value: "UX Researcher" },
      { label: "Deliverable", value: "Audit Report" }
    ]
  },
  {
    id: "floating-hourglass-3d",
    title: "Surrealist 3D Composition",
    category: "3D & Lighting",
    description: "Architectural stair geometry and glass shaders rendered with physically based Arnold lighting.",
    fullDetails: "Modeled modular staircases and procedural glass materials in Autodesk Maya, balancing atmospheric Arnold lighting to emphasize depth and silhouette.",
    image: "images/project-7.jpg",
    alt: "3D render of floating hourglass above minimalist architectural stairs",
    tools: "Autodesk Maya, Arnold",
    year: "Fall 2026",
    highlights: [
      { label: "Role", value: "3D Artist" },
      { label: "Deliverable", value: "Arnold Render" }
    ]
  },
  {
    id: "sandbox-lua-modding",
    title: "Custom Game Event Scripting",
    category: "Game Systems",
    description: "Event-driven Lua scripts and custom sprite sheet assets for sandbox survival gameplay.",
    fullDetails: "Unpacked tile sheet coordinates and wrote modular Lua event listeners to introduce custom progression pacing and in-game UI feedback.",
    image: "images/project-8.jpg",
    alt: "Code editor showing Lua event handler functions alongside pixel sprite sheet",
    tools: "Lua, Blender, Photoshop",
    year: "Summer 2026",
    highlights: [
      { label: "Role", value: "Mod Developer" },
      { label: "Deliverable", value: "Lua Mod Pack" }
    ]
  }
];