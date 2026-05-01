import { z } from "zod";
import { outputFormats, projectTypes } from "@/lib/content";

const fileSchema = z.object({
  name: z.string().min(1, "File name is required."),
  url: z.string().url("A valid file URL is required."),
  size: z.number().optional(),
  type: z.string().optional()
});

export const submissionSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().optional(),
  projectTypes: z
    .array(z.enum(projectTypes))
    .min(1, "Choose at least one project type."),
  description: z
    .string()
    .trim()
    .min(20, "Describe the project in at least 20 characters."),
  desiredFormat: z.enum(outputFormats).optional(),
  deadline: z.string().trim().optional(),
  referralSource: z.string().trim().optional(),
  allowExampleUse: z.enum(["yes", "no"]),
  rightsConfirmation: z.boolean().refine((value) => value, {
    message: "Confirm that you have the right to submit these files."
  }),
  consent: z.boolean().refine((value) => value, {
    message: "Consent is required before submitting."
  }),
  fileUrls: z.array(fileSchema).min(1, "Upload at least one file.")
});

export type SubmissionInput = z.infer<typeof submissionSchema>;
export type UploadedProjectFile = z.infer<typeof fileSchema>;

export const defaultSubmissionValues: SubmissionInput = {
  name: "",
  email: "",
  phone: "",
  projectTypes: [],
  description: "",
  desiredFormat: "Unsure",
  deadline: "",
  referralSource: "",
  allowExampleUse: "no",
  rightsConfirmation: false,
  consent: false,
  fileUrls: []
};

export function summarizeSubmission(data: SubmissionInput) {
  return {
    contact: `${data.name} <${data.email}>`,
    projectTypes: data.projectTypes.join(", "),
    fileCount: data.fileUrls.length,
    desiredFormat: data.desiredFormat || "Unsure",
    deadline: data.deadline || "Not specified"
  };
}
