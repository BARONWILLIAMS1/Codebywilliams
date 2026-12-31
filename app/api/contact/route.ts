import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] || character);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Please submit the form again." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please submit the form again." }, { status: 400 });
  }

  // Quietly accept honeypot submissions without sending mail.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const enquiry = typeof body.enquiry === "string" ? body.enquiry.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const startedAt = Number(body.startedAt);

  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsed < 1800 || elapsed > 60 * 60 * 1000) {
    return NextResponse.json({ error: "Please take a moment to complete the form and try again." }, { status: 400 });
  }
  if (name.length < 2 || name.length > 100 || !EMAIL_PATTERN.test(email) || email.length > 254 ||
      enquiry.length < 3 || enquiry.length > 120 || details.length < 10 || details.length > 5000) {
    return NextResponse.json({ error: "Check the form fields and make sure the project details are at least 10 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "williamsmillionaire9@gmail.com";

  if (!apiKey || !from) {
    return NextResponse.json({
      code: "CONTACT_NOT_CONFIGURED",
      error: "Direct delivery is unavailable. Please prepare an email or contact me by email or WhatsApp.",
    }, { status: 503 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeEnquiry = escapeHtml(enquiry);
  const safeDetails = escapeHtml(details).replace(/\n/g, "<br />");

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New CodeByWilliams enquiry: ${enquiry}`,
        html: `<h2>New website enquiry</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Enquiry:</strong> ${safeEnquiry}</p><p><strong>Details:</strong><br />${safeDetails}</p>`,
        text: `New website enquiry\nName: ${name}\nEmail: ${email}\nEnquiry: ${enquiry}\n\nDetails:\n${details}`,
      }),
    });

    if (!sent.ok) {
      return NextResponse.json({ error: "The message service could not accept your enquiry. Please try again or contact me directly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The message service is temporarily unavailable. Please try again or contact me directly." }, { status: 502 });
  }
}
