import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, authorised security assessment, custom tools and practical technical instruction from CodeByWilliams.",
  alternates: { canonical: "/services" },
};

export default function Page(){ return <InnerPage page="services" />; }
