import type { Metadata } from "next";
import "./globals.css";
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export const metadata: Metadata = { title: { default: "Williams Jasper — CodeByWilliams", template: "%s | CodeByWilliams" }, description: "Williams Jasper builds digital products, develops custom tools and explores cybersecurity through practical engineering.", metadataBase: new URL("https://codebywilliams.vercel.app"), icons: { icon: "/favicon.svg" }, openGraph: { title: "CodeByWilliams — I build. I secure. I create.", description: "Software development, cybersecurity, tools and technical education.", type: "website" } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
