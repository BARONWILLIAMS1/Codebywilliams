import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Learn with Williams",
  description: "Practical web development, cybersecurity fundamentals and networking instruction shaped around your goals.",
  alternates: { canonical: "/learn" },
};

export default function Page(){ return <InnerPage page="learn" />; }
