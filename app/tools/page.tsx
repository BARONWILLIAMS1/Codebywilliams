import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Tools & Automation",
  description: "Cross-platform software prototypes, desktop utilities, automation and practical technical projects by CodeByWilliams.",
  alternates: { canonical: "/tools" },
};

export default function Page(){ return <InnerPage page="tools" />; }
