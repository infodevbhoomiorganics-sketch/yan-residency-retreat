import { z } from "zod";

export const ACCOMMODATION_OPTIONS = [
  "Deluxe Room",
  "Stone Cottage",
  "Wooden Cottage",
  "A-Frame Cottage",
  "Hermitage Cottage",
  "Any Available Accommodation",
] as const;

export type BookingFormValues = {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  accommodation: (typeof ACCOMMODATION_OPTIONS)[number];
  message: string;
};

const dateField = z
  .string()
  .trim()
  .min(1, "Please select a date.")
  .refine((value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsedDate = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
  }, "Please select a valid date.");

export function createBookingEnquirySchema(today: string) {
  return z
    .object({
      name: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
      phone: z
        .string()
        .trim()
        .max(20, "Please enter a valid mobile number.")
        .regex(/^(?:(?:\+?91)[\s-]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number."),
      email: z.union([
        z.literal(""),
        z.string().trim().email("Enter a valid email address.").max(255, "Email address is too long."),
      ]),
      checkIn: dateField,
      checkOut: dateField,
      adults: z.number().int("Enter a whole number.").min(1, "At least one adult is required."),
      children: z.number().int("Enter a whole number.").min(0, "Number of children cannot be negative."),
      accommodation: z.enum(ACCOMMODATION_OPTIONS),
      message: z.string().trim().max(1000, "Please keep your message under 1,000 characters."),
    })
    .superRefine((values, context) => {
      if (values.checkIn && /^\d{4}-\d{2}-\d{2}$/.test(values.checkIn) && values.checkIn < today) {
        context.addIssue({
          code: "custom",
          path: ["checkIn"],
          message: "Check-in cannot be in the past.",
        });
      }

      if (
        values.checkIn &&
        values.checkOut &&
        /^\d{4}-\d{2}-\d{2}$/.test(values.checkIn) &&
        /^\d{4}-\d{2}-\d{2}$/.test(values.checkOut) &&
        values.checkOut <= values.checkIn
      ) {
        context.addIssue({
          code: "custom",
          path: ["checkOut"],
          message: "Check-out must be after check-in.",
        });
      }
    });
}

export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}