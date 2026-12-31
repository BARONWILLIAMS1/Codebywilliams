import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "About Williams Jasper",
  description: "Meet Williams Jasper: a full-stack software developer and cybersecurity practitioner focused on web applications, database-backed workflows and practical engineering.",
  alternates: { canonical: "/about" },
};

export default function Page(){ return <InnerPage page="about" />; }
