import { NextResponse } from "next/server";
import { EnquirySchema } from "@/lib/enquiry-schema";

/**
 * Simple in-memory sliding-window rate limiter (5 requests / 10 minutes per IP).
 * Note: For multi-instance serverless production deployments, replace with a
 * shared Redis / Upstash rate limiter as documented in HANDOVER.md.
 */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const buckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT) {
    buckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  buckets.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions from this connection. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = EnquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message ?? "Please review the highlighted fields and try again.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent honeypot success so bots do not retry
  if (data.website && data.website.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your enquiry has been received.",
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || process.env.CONTACT_EMAIL?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();

  if (resendApiKey && toEmail && fromEmail) {
    const textBody = [
      `Nature of enquiry: ${data.enquiryType}`,
      `Full name: ${data.fullName}`,
      `Company: ${data.companyName}`,
      `Country: ${data.country}`,
      `Corporate email: ${data.corporateEmail}`,
      `Contact number: ${data.contactNumber}`,
      `Commodity: ${data.commodity}`,
      `Quantity & schedule: ${data.quantitySchedule}`,
      `Specifications: ${data.specifications}`,
      `Origin / Destination: ${data.originDestination}`,
      `Preferred Incoterms: ${data.preferredIncoterms}`,
      `Preferred payment terms: ${data.preferredPaymentTerms || "Not specified"}`,
      `Additional details: ${data.additionalDetails || "None"}`,
    ].join("\n");

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.corporateEmail,
        subject: `[Meridian Enquiry] ${data.enquiryType} — ${data.commodity} (${data.companyName})`,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          error:
            "Enquiry delivery failed at the configured mail provider. Please verify email settings or try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you. Your enquiry has been received.",
    });
  }

  // Graceful response when no mail provider is configured
  return NextResponse.json(
    {
      error:
        "Online enquiry delivery is not yet connected to a mail provider. Please configure RESEND_API_KEY, ENQUIRY_FROM_EMAIL, and ENQUIRY_TO_EMAIL before going live.",
    },
    { status: 503 }
  );
}
