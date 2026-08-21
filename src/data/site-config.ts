/**
 * SITE CONFIG
 * ───────────
 * This is the one file to edit for identity, contact info, and navigation.
 * Everything here flows into the header, hero, and footer automatically.
 */

export const siteConfig = {
  name: "Trevor D. Martin",
  initials: "TDM",

  // Shown in the hero eyebrow and the browser tab.
  role: "Systems Administrator",
  focus: "Cybersecurity & IT Infrastructure",

  // Short pitch used in the hero section. Plain text, a couple of sentences.
  summary:
    "I run the IT and security backbone for a medium-sized organization — identity, endpoints, network infrastructure, compliance, and security. Always learning, always improving, and always looking for the next challenge.",

  location: "Anderson, IN",
  email: "tdm91302@gmail.com",
  phone: "+1 (765) 639-5707",

  social: {
    linkedin: "https://linkedin.com/in/trevor-d-martin13",
    github: "https://github.com/TheTrevorM",
  },

  // Used for the CNAME file, canonical URLs, and metadata.
  domain: "trevordmartin.com",

  // Set to false to hide the "open to opportunities" status pill in the header/hero.
  openToOpportunities: true,

  // Top nav + in-page anchor links, in display order.
  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  // Path to a resume file. Drop a PDF at /public/resume.pdf and this will
  // link straight to it — used by the header + hero "Résumé" buttons.
  resumeFile: "/resume.pdf",
};

export type SiteConfig = typeof siteConfig;
