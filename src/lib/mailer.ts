import nodemailer from "nodemailer";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import type { ContactFormInput } from "@/lib/validations/contact";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailContent(enquiry: Omit<ContactFormInput, "website">) {
  const safeName = escapeHtml(enquiry.name);
  const safePhone = escapeHtml(enquiry.phone);
  const safeEmail = escapeHtml(enquiry.email);
  const safeBusiness = escapeHtml(enquiry.businessType);
  const safeBudget = escapeHtml(enquiry.budgetRange);
  const safeDetails = escapeHtml(enquiry.details).replace(/\n/g, "<br />");

  const subject = `[${siteConfig.brandName} Studio] New Quote Request — ${enquiry.name} (${enquiry.budgetRange})`;

  const text = [
    `New quote request received on ${siteConfig.brandName} Studio`,
    `Name: ${enquiry.name}`,
    `Phone / WhatsApp: ${enquiry.phone}`,
    `Email: ${enquiry.email}`,
    `Business Type: ${enquiry.businessType}`,
    `Budget Range: ${enquiry.budgetRange}`,
    ``,
    `Project Details:`,
    enquiry.details,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111827; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #059669;">New Quote Request — ${escapeHtml(siteConfig.brandName)}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: 600; width: 150px;">Name</td><td style="padding: 6px 0;">${safeName}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone / WhatsApp</td><td style="padding: 6px 0;">${safePhone}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td style="padding: 6px 0;">${safeEmail}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Business Type</td><td style="padding: 6px 0;">${safeBusiness}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Budget Range</td><td style="padding: 6px 0;">${safeBudget}</td></tr>
      </table>
      <div style="padding: 12px 14px; background: #f3f4f6; border-radius: 8px;">
        <p style="margin: 0 0 6px; font-weight: 600;">Project Details</p>
        <p style="margin: 0;">${safeDetails}</p>
      </div>
    </div>
  `;

  return { subject, text, html };
}

/**
 * Sends a notification email to the studio owner via Resend or Nodemailer.
 * Skips gracefully with a console warning when credentials are not yet configured.
 */
export async function sendEnquiryNotification(
  enquiry: Omit<ContactFormInput, "website">
): Promise<{ sent: boolean; provider: string }> {
  const provider = (process.env.EMAIL_PROVIDER || "resend").toLowerCase();
  const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    `${siteConfig.brandName} Studio <onboarding@resend.dev>`;

  const { subject, text, html } = buildEmailContent(enquiry);

  if (provider === "nodemailer") {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass) {
      console.warn(
        "[mailer] SMTP_HOST / SMTP_USER / SMTP_PASS missing; skipping email notification."
      );
      return { sent: false, provider: "nodemailer" };
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: enquiry.email,
      subject,
      text,
      html,
    });

    return { sent: true, provider: "nodemailer" };
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.warn(
      "[mailer] RESEND_API_KEY missing; skipping email notification."
    );
    return { sent: false, provider: "resend" };
  }

  const resend = new Resend(resendApiKey);
  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: enquiry.email,
    subject,
    text,
    html,
  });

  if (error) {
    throw new Error(`Resend failed: ${error.message}`);
  }

  return { sent: true, provider: "resend" };
}
