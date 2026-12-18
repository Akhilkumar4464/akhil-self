import { z } from "zod";
import { siteConfig } from "@/config/site";

const businessTypes = siteConfig.contactForm.businessTypes;
const budgetRanges = siteConfig.contactForm.budgetRanges;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(20, "Phone number must be 20 characters or fewer.")
    .regex(
      /^[0-9+\-\s()]{7,20}$/,
      "Phone number can only include digits, spaces, +, -, and parentheses."
    ),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  businessType: z.enum(businessTypes, {
    errorMap: () => ({ message: "Please select your business type." }),
  }),
  budgetRange: z.enum(budgetRanges, {
    errorMap: () => ({ message: "Please select an estimated budget range." }),
  }),
  details: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters).")
    .max(2000, "Project details must be 2,000 characters or fewer."),
  // Honeypot field — must stay empty for legitimate human submissions
  website: z.string().max(200).optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
