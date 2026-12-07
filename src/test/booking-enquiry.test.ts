import { describe, expect, it } from "vitest";

import { createBookingEnquirySchema } from "@/lib/booking-enquiry";

const validEnquiry = {
  name: "Aarav Sharma",
  phone: "+91 9876543210",
  email: "",
  checkIn: "2026-12-08",
  checkOut: "2026-12-10",
  adults: 2,
  children: 0,
  accommodation: "Any Available Accommodation" as const,
  message: "",
};

describe("booking enquiry validation", () => {
  it("accepts a valid enquiry with an optional email", () => {
    expect(createBookingEnquirySchema("2026-12-07").safeParse(validEnquiry).success).toBe(true);
  });

  it("rejects an invalid Indian mobile number", () => {
    const result = createBookingEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      phone: "12345",
    });

    expect(result.success).toBe(false);
  });

  it("rejects check-in dates before today", () => {
    const result = createBookingEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      checkIn: "2026-12-06",
    });

    expect(result.success).toBe(false);
  });

  it("requires check-out to be later than check-in", () => {
    const result = createBookingEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      checkOut: "2026-12-08",
    });

    expect(result.success).toBe(false);
  });

  it("rejects accommodation values outside the enquiry choices", () => {
    const result = createBookingEnquirySchema("2026-12-07").safeParse({
      ...validEnquiry,
      accommodation: "Penthouse Suite",
    });

    expect(result.success).toBe(false);
  });
});