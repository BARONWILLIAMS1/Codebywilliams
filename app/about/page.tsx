import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "About Williams Jasper",
  description: "Meet Williams Jasper: a software developer and cybersecurity practitioner focused on building useful digital products and understanding how systems stay secure.",
  alternates: { canonical: "/about" },
};

export default function Page(){ return <InnerPage page="about" />; }
