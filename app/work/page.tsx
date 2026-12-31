import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Explore selected full-stack projects, public web applications, dashboards, confidential case studies and cross-platform prototypes.",
  alternates: { canonical: "/work" },
};

export default function Page(){ return <InnerPage page="work" />; }
