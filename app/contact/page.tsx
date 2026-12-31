import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";

export const metadata: Metadata = {
  title: "Contact CodeByWilliams",
  description: "Get in touch with Williams Jasper about a digital product, security assessment, custom tool or learning enquiry.",
  alternates: { canonical: "/contact" },
};

// Read only a boolean from server-side configuration, never the credentials.
export const dynamic = "force-dynamic";

export default function Page() {
  const deliveryConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  return <InnerPage page="contact" contactDeliveryConfigured={deliveryConfigured} />;
}
