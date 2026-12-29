import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { en } from "@/content/en";
import type { Inquiry } from "./inquiry-schema";

export class DeliveryNotConfiguredError extends Error {
  constructor() {
    super("SMTP_HOST, INQUIRY_TO and INQUIRY_FROM must be set to receive inquiries.");
    this.name = "DeliveryNotConfiguredError";
  }
}

/** Sends the inquiry by email. Without mail settings, development writes to a file instead. */
export async function deliverInquiry(inquiry: Inquiry): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, INQUIRY_TO, INQUIRY_FROM } = process.env;

  if (!SMTP_HOST || !INQUIRY_TO || !INQUIRY_FROM) {
    if (process.env.NODE_ENV === "production") throw new DeliveryNotConfiguredError();
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    await appendFile(
      path.join(directory, "inquiries.jsonl"),
      `${JSON.stringify({ receivedAt: new Date().toISOString(), ...inquiry })}\n`,
    );
    console.info("Inquiry written to .data/inquiries.jsonl (no SMTP settings found).");
    return;
  }

  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465 && process.env.NODE_ENV === "production",
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  // The recipient is the company itself, so the email is always in English.
  const { categories, budgets } = en.contact.form;
  const country = new Intl.DisplayNames(["en"], { type: "region" }).of(inquiry.country) ?? inquiry.country;

  await transport.sendMail({
    from: { name: "AXIS Globalworks website", address: INQUIRY_FROM },
    to: INQUIRY_TO,
    replyTo: { name: inquiry.name, address: inquiry.email },
    subject: `${categories[inquiry.category]}: ${inquiry.company}`,
    text: [
      `Name:     ${inquiry.name}`,
      `Company:  ${inquiry.company}`,
      `Email:    ${inquiry.email}`,
      `Country:  ${country}`,
      `Subject:  ${categories[inquiry.category]}`,
      `Budget:   ${budgets[inquiry.budget]}`,
      "",
      inquiry.message,
    ].join("\n"),
  });
}
