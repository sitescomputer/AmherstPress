import { describe, expect, it } from "vitest";
import { submissionSchema } from "@/lib/submission";

const validSubmission = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "",
  projectTypes: ["Photo restoration"],
  description:
    "Please repair scratches and fading on this family portrait for printing.",
  desiredFormat: "Restored image",
  deadline: "",
  referralSource: "",
  allowExampleUse: "no",
  rightsConfirmation: true,
  consent: true,
  fileUrls: [
    {
      name: "portrait.jpg",
      url: "https://example.com/portrait.jpg",
      size: 1000,
      type: "image/jpeg"
    }
  ]
};

describe("submissionSchema", () => {
  it("accepts a complete project submission", () => {
    expect(submissionSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("requires a valid email address", () => {
    const result = submissionSchema.safeParse({
      ...validSubmission,
      email: "not-an-email"
    });

    expect(result.success).toBe(false);
  });

  it("requires at least one uploaded file", () => {
    const result = submissionSchema.safeParse({
      ...validSubmission,
      fileUrls: []
    });

    expect(result.success).toBe(false);
  });
});

