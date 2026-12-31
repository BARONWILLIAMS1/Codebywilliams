import type { Metadata } from "next";
import "./globals.css";
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export const metadata: Metadata = { title: { default: "Williams Jasper | Full-Stack Developer — CodeByWilliams", template: "%s | CodeByWilliams" }, description: "Full-stack software developer building responsive React and Next.js websites, Supabase-backed applications, dashboards and cross-platform prototypes.", metadataBase: new URL("https://codebywilliams.vercel.app"), icons: { icon: "/favicon.svg" }, openGraph: { title: "CodeByWilliams — Full-Stack Software Developer", description: "Web applications, interactive interfaces, secure workflows and cross-platform software prototypes.", type: "website" } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
