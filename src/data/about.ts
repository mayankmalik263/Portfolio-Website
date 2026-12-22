// Content of the About page. Mayank's own facts, from career.json, the blog and projects.json.
// Shown in the Commit Graph look since 20 Dec 2026 (src/components/about/AboutSections.tsx).

export const HERO = {
  title: "AI engineer. Full-stack builder.",
  note: "I study in Dehradun and build for a team in Dubai.",
  photo: { src: "/img/me-2.webp", alt: "Mayank at an AWS User Group Dehradun event" },
};

export const SERVICES = [
  {
    title: ["AI agents", "& LLM apps"],
    text: "LangGraph, MCP and FastAPI.",
    image: "/projects/parakh/02-four-agents-one-critic.webp",
  },
  {
    title: ["Full-stack", "web apps"],
    text: "Next.js, React and Supabase.",
    image: "/projects/waffle-da/01-home-page.webp",
  },
  {
    title: ["Machine learning", "& data"],
    text: "Air quality, network traffic, airfares.",
    image: "/projects/apix/03-the-booking-curve.webp",
  },
];

export const TEAMS = [
  { name: "KASA Traders", logo: "/logos/kasa_traders_logo.png" },
  { name: "NewCycl", logo: "/logos/newcycl_logo.jpg" },
  { name: "UPES IET Community", logo: "/logos/upes_iet_logo.jpg" },
  { name: "IEEE CIS", logo: "/logos/ieeecis_logo.jpg" },
  { name: "Manthan", logo: "/logos/manthan_the_marketing_club_of_upes_logo.jpg" },
  { name: "UPES", logo: "/logos/upesdehradun_logo.jpg" },
  { name: "UPES ACM", logo: "/logos/acm-logo.jpg" },
  { name: "UPES CSI", logo: "/logos/csi-logo.jpg" },
  { name: "UPES SPE", logo: "/logos/spe-logo.jpg" },
  { name: "OPEN Community", logo: "/logos/open_community_logo.jpg" },
  { name: "IIT Roorkee", logo: "/logos/iit.png" },
];

/** Each row: what, then where. */
export const RECOGNITION: [string, string][] = [
  ["Top 2 interns of the batch", "NewCycl"],
  ["Lead Changemaker badge", "UPES SRIJAN"],
  ["Best Batch Representative", "UPES ACM"],
];

/** Teams I led or helped, each as one number. */
export const ROLES = [
  { stat: "13", text: "people in the team I built", role: "PR & Sponsorship Head, now VP", org: "UPES IET Community", logo: "/logos/upes_iet_logo.jpg" },
  { stat: "~100", text: "students helped to find internships", role: "Lead Enabler", org: "UPES", logo: "/logos/upesdehradun_logo.jpg" },
  { stat: "~60", text: "interns supervised", role: "Senior Mentor", org: "UPES", logo: "/logos/upesdehradun_logo.jpg" },
  { stat: "~1,160", text: "students represented", role: "Head Boy", org: "Model School, Rohtak", logo: "/logos/model_school_rohtak_logo.jpg" },
];
