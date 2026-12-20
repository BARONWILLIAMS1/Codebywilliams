import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Explore websites, web applications and digital projects built by Williams Jasper.",
  alternates: { canonical: "/work" },
};

export default function Page(){ return <InnerPage page="work" />; }
