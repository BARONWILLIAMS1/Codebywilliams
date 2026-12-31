import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Services",
  description: "Full-stack web development, React and Next.js apps, business dashboards, agency collaboration, custom tools and authorised application security review.",
  alternates: { canonical: "/services" },
};

export default function Page(){ return <InnerPage page="services" />; }
