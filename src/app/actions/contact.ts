"use server";

import { Resend } from "resend";
import { z } from "zod";
import { sanitizeSingleLine } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(3000, "Message must be under 3,000 characters"),
  honeypot: z.string().max(0, "Spam check triggered"),
});

export type ContactActionState = {
  success: boolean;
  configured?: boolean;
  message?: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
    honeypot?: string[];
  };
};

// Simple in-memory rate limiter per sender email / global burst guard (best-effort on serverless).
const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 4;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const list = (recentSubmissions.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    recentSubmissions.set(key, list);
    return true;
  }
  list.push(now);
  recentSubmissions.set(key, list);
  return false;
}

export async function sendContactMessage(
  _prevState: ContactActionState | unknown,
  formData: FormData
): Promise<ContactActionState> {
  const rawName = String(formData.get("name") ?? "");
  const rawEmail = String(formData.get("email") ?? "");
  const rawMessage = String(formData.get("message") ?? "");
  const rawHoneypot = String(formData.get("honeypot") ?? "");

  const validated = contactSchema.safeParse({
    name: sanitizeSingleLine(rawName, 100),
    email: sanitizeSingleLine(rawEmail, 160),
    message: rawMessage.replace(/\u0000/g, "").trim(),
    honeypot: rawHoneypot,
  });

  if (!validated.success) {
    return {
      success: false,
      errors: validated.error.flatten().fieldErrors,
      message: "Please correct the highlighted fields.",
    };
  }

  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || "utsabsinha468@gmail.com";
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || "UTSAB.OS Contact <onboarding@resend.dev>";

  if (!apiKey) {
    return {
      success: false,
      configured: false,
      message: `Email delivery is not configured (missing RESEND_API_KEY). Please reach out directly at ${recipient}.`,
    };
  }

  if (isRateLimited(validated.data.email.toLowerCase())) {
    return {
      success: false,
      message: "Too many messages submitted recently. Please wait a few minutes or email directly.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: recipient,
      replyTo: validated.data.email,
      subject: `[UTSAB.OS Inquiry] ${validated.data.name}`,
      text: [
        `Name: ${validated.data.name}`,
        `Email: ${validated.data.email}`,
        "",
        "Message:",
        validated.data.message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend API error:", error);
      return {
        success: false,
        message: `Delivery failed (${error.message}). Please email ${recipient} directly.`,
      };
    }

    return {
      success: true,
      configured: true,
      message: `Inquiry transmitted to ${recipient}.`,
    };
  } catch (err) {
    console.error("Contact form error:", err);
    return {
      success: false,
      message: `Transmission failed. Please email ${recipient} directly.`,
    };
  }
}
