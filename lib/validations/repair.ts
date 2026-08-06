import { z } from "zod";

export const repairSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Full name must be at least 3 characters")
    .max(50, "Full name cannot exceed 50 characters"),

  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),

  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),

  brand: z
    .string()
    .trim()
    .min(2, "Brand is required"),

  model: z
    .string()
    .trim()
    .min(2, "Model is required"),

  problem: z
    .string()
    .trim()
    .min(10, "Problem description must be at least 10 characters")
    .max(500, "Problem description is too long"),

  address: z
    .string()
    .trim()
    .min(5, "Address is required"),

  preferredDate: z
    .string()
    .min(1, "Please select a preferred date"),
});

export type RepairFormData = z.infer<typeof repairSchema>;