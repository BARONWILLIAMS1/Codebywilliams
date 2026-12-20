import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Contact CodeByWilliams",
  description: "Get in touch with Williams Jasper about a digital product, security assessment, custom tool or learning enquiry.",
  alternates: { canonical: "/contact" },
};

export default function Page(){ return <InnerPage page="contact" />; }
