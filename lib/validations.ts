import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2,  "Name must be at least 2 characters")
    .max(60, "Name must be under 60 characters"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  subject: z
    .string()
    .min(3,   "Subject must be at least 3 characters")
    .max(100, "Subject must be under 100 characters"),
  message: z
    .string()
    .min(1,   "Message is required")
    .max(2000, "Message must be under 2000 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
