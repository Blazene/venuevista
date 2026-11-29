import { z } from "zod";

export const EVENT_TYPES = [
  "wedding",
  "corporate",
  "private-party",
  "banquet",
  "outdoor",
] as const;

export const EVENT_TYPE_LABELS: Record<(typeof EVENT_TYPES)[number], string> = {
  wedding: "Wedding",
  corporate: "Corporate event",
  "private-party": "Private party",
  banquet: "Banquet",
  outdoor: "Outdoor / lawn",
};

const todayISO = () => new Date().toISOString().slice(0, 10);

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address")
    .max(120, "Email is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s\-()]{7,18}$/, "Enter a valid phone number"),
  venueId: z.string().trim().min(1, "Please select a venue").max(100),
  eventType: z.enum(EVENT_TYPES, { message: "Select an event type" }),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select an event date")
    .refine((v) => !Number.isNaN(Date.parse(v)), "Select a valid date")
    .refine((v) => v >= todayISO(), "Event date must be today or later"),
  guestCount: z
    .number({ message: "Enter the number of guests" })
    .int("Guest count must be a whole number")
    .min(10, "Minimum 10 guests")
    .max(5000, "Maximum 5000 guests"),
  message: z.string().trim().max(1000, "Keep it under 1000 characters").optional(),
  // Honeypot: real users never see or fill this field
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
