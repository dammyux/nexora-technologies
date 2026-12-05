import { z } from "zod";

export const PROJECT_TYPES = [
  "Product Engineering (Web App / Platform)",
  "Performance Engineering (Speed & Core Web Vitals)",
  "Digital Strategy (Roadmap & Brand Architecture)",
  "Experience Intelligence (UX Audit & Accessibility)",
  "Interface Design (UI & Design System)",
  "Growth Intelligence (SEO & Conversion)",
  "Full-Stack Mission (Multi-Division)",
] as const;

export const BUDGET_RANGES = [
  "Under $15,000",
  "$15,000 – $35,000",
  "$35,000 – $75,000",
  "$75,000+",
  "Flexible / Exploring Scope",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business or personal email address."),
  company: z
    .string()
    .trim()
    .max(100, "Company name must be 100 characters or fewer.")
    .optional()
    .or(z.literal("")),
  projectType: z
    .string()
    .min(1, "Please select a project type or specialist division."),
  budget: z.string().optional().or(z.literal("")),
  details: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project goals and timeline.")
    .max(2000, "Project details must be 2,000 characters or fewer."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you understand this is a project inquiry.",
  }),
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
