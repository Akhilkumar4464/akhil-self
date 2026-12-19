import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { sendEnquiryNotification } from "@/lib/mailer";
import { connectToDatabase } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validations/contact";
import { Enquiry } from "@/models/Enquiry";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently accept & discard bot submissions that fill the hidden honeypot field
  if (
    body &&
    typeof body === "object" &&
    "website" in body &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json(
      {
        success: true,
        message: "Thanks! Your quote request has been received.",
      },
      { status: 200 }
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many requests. Please wait ${rateLimit.retryAfterSeconds} seconds or message on WhatsApp.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const { website: _honeypot, ...enquiryData } = parsed.data;
  void _honeypot;

  try {
    const session = await auth().catch(() => null);
    await connectToDatabase();
    await Enquiry.create({
      ...enquiryData,
      userId: session?.user?.id ?? null,
      sourceIpHash: hashIp(clientIp),
    });
  } catch (error) {
    console.error("[api/contact] Database write failed:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Could not save your request right now. Please chat on WhatsApp or email directly.",
      },
      { status: 500 }
    );
  }

  try {
    await sendEnquiryNotification(enquiryData);
  } catch (emailError) {
    // Lead is already safely persisted in MongoDB; log email failure without dropping lead
    console.error("[api/contact] Email notification failed:", emailError);
  }

  return NextResponse.json(
    {
      success: true,
      message:
        "Thanks! Your quote request is saved and I'll reply within 24 hours.",
    },
    { status: 201 }
  );
}
