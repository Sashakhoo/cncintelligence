import { z } from "zod";
import { getContent } from "@/content/site";

const services = getContent().contact.form.service.options;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: z.string().trim().min(1, "Please enter your company.").max(150),
  email: z.email("Please enter a valid email address.").max(200),
  whatsapp: z
    .string()
    .trim()
    .max(30)
    .regex(/^$|^\+?[0-9\s\-()]{7,20}$/, "Please enter a valid phone number.")
    .optional()
    .default(""),
  service: z.enum(services as [string, ...string[]], { message: "Please choose a service." }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};
