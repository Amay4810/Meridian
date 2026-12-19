import { z } from "zod";

export const EnquiryTypeSchema = z.enum(["Purchase", "Supply", "Partnership"]);

export const EnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  companyName: z.string().trim().min(2, "Please enter your company name.").max(160),
  country: z.string().trim().min(2, "Please enter your country.").max(100),
  corporateEmail: z
    .string()
    .trim()
    .email("Please enter a valid corporate email address.")
    .max(160),
  contactNumber: z.string().trim().min(5, "Please enter a contact number.").max(40),
  enquiryType: EnquiryTypeSchema,
  commodity: z.string().trim().min(2, "Please specify or select a commodity.").max(160),
  quantitySchedule: z
    .string()
    .trim()
    .min(2, "Please describe the required or available quantity and schedule.")
    .max(300),
  specifications: z
    .string()
    .trim()
    .min(2, "Please outline the product specifications.")
    .max(1200),
  originDestination: z
    .string()
    .trim()
    .min(2, "Please indicate origin and/or destination.")
    .max(240),
  preferredIncoterms: z
    .string()
    .trim()
    .min(2, "Please indicate preferred Incoterms (e.g. FOB, CIF, CFR).")
    .max(120),
  preferredPaymentTerms: z.string().trim().max(240).optional(),
  additionalDetails: z.string().trim().max(2500).optional(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you have read the privacy notice before submitting.",
    }),
  }),
  // Honeypot anti-spam trap (must remain blank)
  website: z.string().max(0).optional(),
});

export type EnquiryPayload = z.infer<typeof EnquirySchema>;

export const Step1Schema = EnquirySchema.pick({
  fullName: true,
  companyName: true,
  country: true,
  corporateEmail: true,
  contactNumber: true,
});

export const Step2Schema = EnquirySchema.pick({
  enquiryType: true,
  commodity: true,
  quantitySchedule: true,
  specifications: true,
});
