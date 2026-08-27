import { z } from "zod";

export const customerFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone is required")
    .regex(/^[\d\s()+\-.]{7,20}$/, "Enter a valid phone number"),
  company: z.string().max(100).optional().or(z.literal("")),
  status: z.enum(["active", "inactive"]),
  lastContact: z.string().min(1, "Last contact date is required"),
  notes: z.string().max(2000).optional().or(z.literal("")),
});

export type CustomerFormValues = z.infer<typeof customerFormSchema>;
