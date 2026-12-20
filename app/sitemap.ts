import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base="https://codebywilliams.vercel.app"; return ["","/about","/work","/services","/tools","/learn","/contact"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:"monthly",priority:path===""?1:.7})); }
