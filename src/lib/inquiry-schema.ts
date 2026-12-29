import { z } from "zod";
import { countryCodes, inquiryBudgets, inquiryCategories } from "@/data/inquiry";

/**
 * Shared by the browser and the server. Messages are codes, not sentences:
 * the form looks up the text in the visitor's language.
 */
export type InquiryErrorCode =
  "name" | "company" | "email" | "country" | "category" | "budget" | "messageShort" | "messageLong" | "tooLong";

const code = (value: InquiryErrorCode) => value;

/** Single-line text: control characters could otherwise break mail headers. */
const line = (error: InquiryErrorCode, min: number, max: number) =>
  z
    .string(code(error))
    .transform((value) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim())
    .pipe(z.string().min(min, code(error)).max(max, code("tooLong")));

export const inquirySchema = z.object({
  name: line("name", 2, 120),
  company: line("company", 2, 160),
  email: z
    .string(code("email"))
    .trim()
    .max(254, code("tooLong"))
    .pipe(z.email(code("email"))),
  country: z.string(code("country")).refine((value) => countryCodes.includes(value), code("country")),
  category: z.enum(inquiryCategories, code("category")),
  budget: z.enum(inquiryBudgets, code("budget")),
  message: z.string(code("messageShort")).trim().min(20, code("messageShort")).max(5000, code("messageLong")),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;

export type InquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<InquiryField, InquiryErrorCode>> }
  | { status: "failed"; reason: "rate" | "unavailable" | "delivery" }
  | { status: "sent"; email: string };
