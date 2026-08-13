// ============================================================
// TEMPLATE CONFIG — this is the only file most buyers need to edit.
// Replace every value below with your own info, then swap the
// placeholder images in /public/profile and /public/work for your
// own photo and project files.
// ============================================================

export const site = {
  name: "Jordan Lee",
  role: "Visual Designer & Motion Creative",
  location: "Your City, Country",
  email: "hello@yourname.com",
  phone: "+1 555 000 0000",
  experience: "3+ Years",
  projectsCount: "20+",
  clientsCount: "10+",
  profilePhoto: "/profile/avatar-placeholder.jpg",
  // Optional — leave as "" to hide the intro-video card in the About
  // section entirely. Set a path (e.g. "/profile/intro.mp4") once you
  // have your own clip, and drop a matching poster image at
  // /public/profile/intro-poster.jpg.
  introVideo: "",
  socials: [
    { label: "Email", icon: "email", href: "mailto:hello@yourname.com" },
    { label: "Behance", icon: "behance", href: "#" },
    { label: "Instagram", icon: "instagram", href: "#" },
    { label: "Telegram", icon: "telegram", href: "#" },
  ],
};

export type Category = "Graphic Design" | "Infographic" | "Motion Graphics" | "Video Editing";

export type Media =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster?: string };

export type Project = {
  id: number;
  title: string;
  client: string;
  category: Category;
  aspect: "16:9" | "1:1" | "9:16" | "4:5" | "3:4";
  year: string;
  featured?: boolean;
  isRealClient?: boolean;
  cover: string; // thumbnail shown in the grid
  gallery: Media[]; // shown in the project modal
  summary: string;
  role: string;
  tools: string[];
};

// Sample projects — replace title/client/summary/tools with your own,
// and swap each project's images in /public/work/<folder>/.
// `featured: true` controls which 3 projects show on the homepage
// (the rest appear on the /work page). Set isRealClient: true to show
// a "Client Work" badge — great for real paid projects vs. practice pieces.
export const projects: Project[] = [
  {
    id: 1,
    title: "Sample Brand Campaign",
    client: "Example Client Co.",
    category: "Graphic Design",
    aspect: "4:5",
    year: "2026",
    featured: true,
    isRealClient: true,
    cover: "/work/project-one/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-one/cover.jpg" }],
    summary:
      "Replace this with a short description of the project — what it was for, who the client was, and what you delivered.",
    role: "Graphic Designer",
    tools: ["Photoshop", "Illustrator"],
  },
  {
    id: 2,
    title: "Sample Data Story",
    client: "Example Research Group",
    category: "Infographic",
    aspect: "1:1",
    year: "2026",
    featured: true,
    cover: "/work/project-two/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-two/cover.jpg" }],
    summary:
      "Describe how you turned data or a complex idea into a clear visual story here.",
    role: "Infographic Designer",
    tools: ["Illustrator", "Figma"],
  },
  {
    id: 3,
    title: "Sample Motion Reel",
    client: "Example Product Launch",
    category: "Motion Graphics",
    aspect: "9:16",
    year: "2026",
    featured: true,
    cover: "/work/project-three/cover.jpg",
    gallery: [
      { type: "image", src: "/work/project-three/cover.jpg" },
      // Add a video like this once you have your own file:
      // { type: "video", src: "/work/project-three/video.mp4" },
    ],
    summary: "Describe the animation or motion piece and what it was made for.",
    role: "Motion Designer",
    tools: ["After Effects"],
  },
  {
    id: 4,
    title: "Sample Video Edit",
    client: "Example Media Co.",
    category: "Video Editing",
    aspect: "16:9",
    year: "2026",
    cover: "/work/project-four/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-four/cover.jpg" }],
    summary: "Describe the video project — footage source, edit style, deliverable format.",
    role: "Video Editor",
    tools: ["Premiere Pro", "DaVinci Resolve"],
  },
  {
    id: 5,
    title: "Sample Poster Series",
    client: "Example Retail Brand",
    category: "Graphic Design",
    aspect: "4:5",
    year: "2026",
    isRealClient: true,
    cover: "/work/project-five/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-five/cover.jpg" }],
    summary: "A short summary of a real client project goes here.",
    role: "Graphic Designer",
    tools: ["Photoshop"],
  },
  {
    id: 6,
    title: "Sample Process Diagram",
    client: "Example Startup",
    category: "Infographic",
    aspect: "4:5",
    year: "2026",
    cover: "/work/project-six/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-six/cover.jpg" }],
    summary: "Explain the process or workflow this infographic communicates.",
    role: "Infographic Designer",
    tools: ["Illustrator"],
  },
  {
    id: 7,
    title: "Sample Logo Animation",
    client: "Example Tech Co.",
    category: "Motion Graphics",
    aspect: "1:1",
    year: "2026",
    cover: "/work/project-seven/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-seven/cover.jpg" }],
    summary: "Describe the animation style and where it was used (intro, ad, social).",
    role: "Motion Designer",
    tools: ["After Effects"],
  },
  {
    id: 8,
    title: "Sample Social Highlight Reel",
    client: "Example Event Co.",
    category: "Video Editing",
    aspect: "9:16",
    year: "2026",
    cover: "/work/project-eight/cover.jpg",
    gallery: [{ type: "image", src: "/work/project-eight/cover.jpg" }],
    summary: "Describe the event or footage and how you cut it for social platforms.",
    role: "Video Editor",
    tools: ["Premiere Pro"],
  },
];

export const categories: ("All" | Category)[] = [
  "All",
  "Graphic Design",
  "Infographic",
  "Motion Graphics",
  "Video Editing",
];

export const skillGroups = [
  {
    label: "Design",
    skills: ["Graphic Design", "Brand Identity", "Poster Design", "Social Media Design", "Typography", "Layout"],
  },
  {
    label: "Infographics",
    skills: ["Data Visualization", "Information Design", "Presentation Design", "Process Diagrams"],
  },
  {
    label: "Motion",
    skills: ["Motion Graphics", "Logo Animation", "Typography Animation", "Explainer Animation"],
  },
  {
    label: "Video",
    skills: ["Video Editing", "Color Grading", "Sound Design", "YouTube Editing"],
  },
];

export const tools = [
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Premiere Pro",
  "Figma",
  "DaVinci Resolve",
];

export const services = [
  {
    icon: "◆",
    title: "Graphic Design",
    description: "Visual designs that communicate your brand, product, or message clearly.",
    items: ["Posters & flyers", "Social media graphics", "Brochures", "Brand materials"],
  },
  {
    icon: "▤",
    title: "Infographic Design",
    description: "Turning complex information and data into clear, engaging visual stories.",
    items: ["Data visualization", "Educational infographics", "Process diagrams", "Report graphics"],
  },
  {
    icon: "▶",
    title: "Motion Graphics",
    description: "Bringing static designs to life through animation and motion.",
    items: ["Logo animation", "Typography animation", "Explainer graphics", "Ad animation"],
  },
  {
    icon: "◉",
    title: "Video Editing",
    description: "Turning raw footage into polished video designed for its platform.",
    items: ["YouTube videos", "Social reels", "Color grading", "Sound design"],
  },
];
