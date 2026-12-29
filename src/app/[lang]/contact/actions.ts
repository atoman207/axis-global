"use server";

import { headers } from "next/headers";
import { deliverInquiry, DeliveryNotConfiguredError } from "@/lib/deliver-inquiry";
import { inquirySchema, type InquiryErrorCode, type InquiryField, type InquiryState } from "@/lib/inquiry-schema";
import { allowRequest } from "@/lib/rate-limit";

export async function submitInquiry(_previous: InquiryState, formData: FormData): Promise<InquiryState> {
  const parsed = inquirySchema.safeParse(
    Object.fromEntries(
      ["name", "company", "email", "country", "category", "budget", "message"].map((field) => [
        field,
        formData.get(field) ?? "",
      ]),
    ),
  );

  // People never see this field. Bots fill it in, and get no hint that it matters.
  if (formData.get("website")) {
    return { status: "sent", email: parsed.success ? parsed.data.email : "" };
  }

  if (!parsed.success) {
    const errors: Partial<Record<InquiryField, InquiryErrorCode>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as InquiryField;
      errors[field] ??= issue.message as InquiryErrorCode;
    }
    return { status: "invalid", errors };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-real-ip") ?? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowRequest(ip)) return { status: "failed", reason: "rate" };

  try {
    await deliverInquiry(parsed.data);
    return { status: "sent", email: parsed.data.email };
  } catch (error) {
    // Log the cause, never the visitor's details.
    console.error("Inquiry was not delivered:", error instanceof Error ? `${error.name}: ${error.message}` : error);
    return { status: "failed", reason: error instanceof DeliveryNotConfiguredError ? "unavailable" : "delivery" };
  }
}
