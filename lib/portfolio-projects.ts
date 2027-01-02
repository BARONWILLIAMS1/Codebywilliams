// Shared portfolio catalogue. Confidential projects intentionally omit external links and identifying details.
export type PortfolioProject = {
  id: string;
  name: string;
  mark: string;
  type: string;
  summary: string;
  tags: string[];
  visibility: "live" | "source" | "private";
  url?: string;
};

export const projects: PortfolioProject[] = [
  {
    id: "prefer-clean-hub",
    name: "Prefer Clean Hub",
    mark: "PCH",
    type: "Service platform · Private repository",
    summary: "A service application with customer bookings, authentication, a dashboard and order tracking. Built with React, TypeScript and Supabase.",
    tags: ["React", "TypeScript", "Supabase", "Booking", "Authentication"],
    visibility: "private",
  },
  {
    id: "account-management",
    name: "Account Management App",
    mark: "AMA",
    type: "Full-stack application · Confidential",
    summary: "A private application with authenticated dashboards, role-based administration, real-time support chat, notifications and progressive web app support.",
    tags: ["Next.js", "TypeScript", "Supabase", "Role-based access", "PWA"],
    visibility: "private",
  },
  {
    id: "converthub",
    name: "ConvertHub",
    mark: "CH",
    type: "Cross-platform software · Prototype",
    summary: "A local-first file conversion prototype for Windows and Android, with React, Electron, Capacitor and Azure Pipelines build configurations.",
    tags: ["React", "Electron", "Capacitor", "Azure Pipelines", "File processing"],
    visibility: "source",
    url: "https://github.com/BARONWILLIAMS1/converthub-desktop-",
  },
  {
    id: "central-investigation",
    name: "Central Investigation",
    mark: "CI",
    type: "Business website & enquiry workflow",
    summary: "Responsive business website with server-side form processing and email delivery of enquiry attachments.",
    tags: ["Responsive web", "Server-side forms", "Email integration"],
    visibility: "live",
    url: "https://centralinvestigation.vercel.app",
  },
  {
    id: "stephanol-studios",
    name: "Stephanol Studios",
    mark: "SS",
    type: "Studio platform / Dashboard",
    summary: "Studio web application and dashboard.",
    tags: ["Web application", "Dashboard"],
    visibility: "live",
    url: "https://stephanol-studios.onrender.com/dashboard",
  },
  {
    id: "solana",
    name: "Solana",
    mark: "S",
    type: "Web experience",
    summary: "A web experience exploring a digital product interface.",
    tags: ["Web development"],
    visibility: "live",
    url: "https://solana-psi-ten.vercel.app/",
  },
  {
    id: "tesla-investment-platform",
    name: "Tesla Investment Platform",
    mark: "TIP",
    type: "Web platform",
    summary: "A financial-themed web platform interface.",
    tags: ["Web platform"],
    visibility: "live",
    url: "https://tesla-investment-platform.vercel.app/",
  },
  {
    id: "real-estate",
    name: "Real Estate Platform",
    mark: "REP",
    type: "Property platform",
    summary: "A property-focused web platform.",
    tags: ["Real estate", "Web development"],
    visibility: "live",
    url: "https://real-estate-platform-blush.vercel.app/",
  },
  {
    id: "agriprospere",
    name: "AgriProspere",
    mark: "AP",
    type: "Agriculture platform",
    summary: "A website for an agriculture-focused platform.",
    tags: ["Web development"],
    visibility: "live",
    url: "https://www.agriprospere.com/",
  },
  {
    id: "univery",
    name: "Univery",
    mark: "U",
    type: "Campus delivery marketplace",
    summary: "A campus delivery app with mobile-first store browsing, delivery-location selection and separate active and past order views. Recent customer-dashboard checks used synthetic data.",
    tags: ["Responsive web", "Customer dashboards", "Delivery workflows"],
    visibility: "live",
    url: "https://Univery.vercel.app/",
  },
];

export const featuredProjects = projects.slice(0, 4);
