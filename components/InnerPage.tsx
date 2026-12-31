"use client";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { usePathname } from "next/navigation";
import { projects } from "@/lib/portfolio-projects";

type InnerContent = {
  eyebrow: string;
  title: string;
  intro: string;
  blocks?: Array<[string, string]>;
  showProjects?: boolean;
  contact?: boolean;
};

const data: Record<"about" | "work" | "services" | "tools" | "learn" | "contact", InnerContent> = {
  about: {
    eyebrow: "THE PERSON BEHIND THE WORK",
    title: "A full-stack builder with a security mindset.",
    intro: "I'm Williams Jasper, a full-stack software developer and cybersecurity practitioner based in Nigeria. I work on responsive websites, authenticated applications, business dashboards and cross-platform software prototypes.",
    blocks: [
      ["Web & application development", "Five years of web development experience across React, Next.js, TypeScript and web platforms."],
      ["Backend workflows", "Supabase and database-backed applications, authentication, dashboards, service bookings, forms and real-time interfaces."],
      ["Cybersecurity & networking", "Four years of cybersecurity experience, with an interest in web application security, vulnerability analysis, authorised labs and networking."],
      ["Beyond the browser", "Cross-platform prototypes with Electron and Capacitor, practical tools, scripts and technical instruction."],
    ],
  },
  work: {
    eyebrow: "SELECTED WORK",
    title: "From web experiences to working applications.",
    intro: "Explore selected work, from public websites and dashboards to cross-platform prototypes and full-stack case studies. Private projects are summarised without sharing their source or confidential data.",
    showProjects: true,
  },
  services: {
    eyebrow: "WAYS TO WORK TOGETHER",
    title: "What can we make work?",
    intro: "Available for freelance projects and remote agency collaboration. Bring an idea, a clear brief or an existing product that needs development.",
    blocks: [
      ["Responsive websites", "Business websites, landing pages, modern interfaces and interactive frontend development."],
      ["Full-stack web applications", "React and Next.js apps with authentication, dashboards, forms and Supabase-backed data workflows."],
      ["Business tools & automation", "Service-booking platforms, customer portals, custom utilities and cross-platform prototypes."],
      ["Application security", "Authorised web application security review, vulnerability analysis and practical recommendations."],
      ["Agency development support", "Project-based collaboration on frontend builds, backend workflows and existing web applications."],
      ["Technical instruction", "Practical instruction in web development, cybersecurity fundamentals and networking."],
    ],
  },
  tools: {
    eyebrow: "TOOLS & AUTOMATION",
    title: "Small tools. Useful outcomes.",
    intro: "I build utilities and prototypes around real workflows, with an emphasis on usability and practical engineering.",
    blocks: [
      ["ConvertHub", "A local-first file-conversion prototype using React, Electron, Capacitor and build configurations for Windows and Android. See the public source in Selected Work."],
      ["Custom scripts", "Purpose-built scripts and automation for development and technical workflows."],
      ["Security research", "Experimental research and testing, limited to isolated labs or systems where testing is explicitly authorised."],
    ],
  },
  learn: {
    eyebrow: "LEARN WITH ME",
    title: "Learn by building, testing and understanding.",
    intro: "Practical instruction shaped around the learner's goals, current level and pace.",
    blocks: [
      ["Web development", "HTML, CSS, JavaScript, TypeScript, React and the foundations of building for the web."],
      ["Cybersecurity fundamentals", "Security concepts, web security awareness, OWASP Top 10 and safe lab-based practice."],
      ["Networking & IT", "TCP/IP, DNS, DHCP, LAN/WAN concepts, troubleshooting and practical network labs."],
    ],
  },
  contact: {
    eyebrow: "START A CONVERSATION",
    title: "Tell me what you're working on.",
    intro: "Prepare a short project enquiry, or reach out by email or WhatsApp. A clear brief helps me understand your goals.",
    contact: true,
  },
};
export default function InnerPage({page,contactDeliveryConfigured=false}:{page:keyof typeof data;contactDeliveryConfigured?:boolean}){const d=data[page];const pathname=usePathname();const active=(path:string)=>pathname===path?"page":undefined;return <main className="inner-shell"><a className="skip-link" href="#main-content">Skip to content</a><header className="site-header"><Link className="brand" href="/"><img src="/assets/codebywilliams-icon.svg" alt="CBW"/></Link><nav className="nav-pill" aria-label="Primary navigation"><Link href="/about" aria-current={active("/about")}>About</Link><Link href="/work" aria-current={active("/work")}>Work</Link><Link href="/services" aria-current={active("/services")}>Services</Link><Link href="/tools" aria-current={active("/tools")}>Tools</Link><Link href="/learn" aria-current={active("/learn")}>Learn</Link><Link href="/contact" aria-current={active("/contact")} className="nav-contact">Let's talk ↗</Link></nav><details className="mobile-nav"><summary>MENU <span>＋</span></summary><div><Link href="/about" aria-current={active("/about")}>About</Link><Link href="/work" aria-current={active("/work")}>Work</Link><Link href="/services" aria-current={active("/services")}>Services</Link><Link href="/tools" aria-current={active("/tools")}>Tools</Link><Link href="/learn" aria-current={active("/learn")}>Learn</Link><Link href="/contact" aria-current={active("/contact")}>Contact ↗</Link></div></details></header><section className="inner-hero" id="main-content"><p className="eyebrow"><i/> {d.eyebrow}</p><h1>{d.title}</h1><p>{d.intro}</p></section>{d.showProjects&&<section className="inner-grid portfolio-work-grid" aria-label="Selected projects">{projects.map((p,i)=><article className="inner-project work-project" key={p.id} id={`project-${p.id}`}><span className="work-project-index">{String(i+1).padStart(2,"0")} / {p.type}</span><h2>{p.name}</h2><p>{p.summary}</p><div className="project-tags" aria-label="Technologies and capabilities">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{p.visibility==="private"?<p className="private-project-note">PRIVATE PROJECT SUMMARY · SOURCE NOT PUBLIC</p>:p.url?<a href={p.url} target="_blank" rel="noreferrer">{p.visibility==="source"?"VIEW PUBLIC SOURCE ↗":"VISIT PROJECT ↗"}</a>:null}</article>)}</section>}{d.blocks&&<section className="inner-grid">{d.blocks.map((b,i)=><article className="inner-project" key={b[0]}><span>0{i+1} / {page.toString().toUpperCase()}</span><h2>{b[0]}</h2><p>{b[1]}</p></article>)}</section>}{d.contact&&<section className="contact-layout"><ContactForm deliveryConfigured={contactDeliveryConfigured}/><aside className="contact-aside"><span className="section-kicker">PREFER ANOTHER CHANNEL?</span><a href="mailto:williamsmillionaire9@gmail.com"><small>EMAIL</small><strong>williamsmillionaire9@gmail.com</strong><span>Send an email ↗</span></a><a href="https://wa.me/2347077812780" target="_blank" rel="noreferrer"><small>WHATSAPP</small><strong>+234 707 781 2780</strong><span>Start a WhatsApp chat ↗</span></a><p>Share a little context and I’ll have a clearer idea of how to help.</p></aside></section>}<footer><Link href="/" className="footer-brand">CBW<span>.</span></Link><p>WILLIAMS JASPER · CODEBYWILLIAMS</p><div><Link href="/">HOME</Link><Link href="/work">WORK</Link><Link href="/contact">CONTACT</Link></div><small>© {new Date().getFullYear()} CODEBYWILLIAMS</small></footer></main>}
