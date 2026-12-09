import emailjs from "@emailjs/browser";
import type { ContactFormValues } from "./validations";

const SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? "";

/**
 * Send a contact form submission via EmailJS.
 * Throws on failure so the caller (useEmailJS hook) can set error state.
 *
 * EmailJS template variables used:
 *   {{from_name}}   — sender's name
 *   {{from_email}}  — sender's email
 *   {{subject}}     — email subject
 *   {{message}}     — message body
 */
export async function sendEmail(data: ContactFormValues): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error(
      "EmailJS env vars not set. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, " +
      "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to .env.local"
    );
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name:  data.name,
      from_email: data.email,
      subject:    data.subject,
      message:    data.message,
    },
    { publicKey: PUBLIC_KEY }
  );
}
