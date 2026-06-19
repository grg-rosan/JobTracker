import { z } from "zod";

const JobTypeEnum = z.enum(["Internship", "Full-time", "Part-time"]);
const ApplicationStatusEnum = z.enum(["Applied", "Interviewing", "Offer", "Rejected"]);

export const createApplicationSchema = z.object({
  company_name: z
    .string({ required_error: "Company name is required" })
    .min(2, "Company name must be at least 2 characters"),
  job_title: z
    .string({ required_error: "Job title is required" })
    .min(1, "Job title is required"),
  job_type: JobTypeEnum,
  status: ApplicationStatusEnum.default("Applied"),
  applied_date: z
    .string({ required_error: "Applied date is required" })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Applied date must be a valid date string",
    }),
  notes: z.string().optional().nullable(),
});

export const updateApplicationSchema = createApplicationSchema.partial();
