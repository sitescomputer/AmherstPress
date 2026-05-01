import { NextResponse } from "next/server";
import { sendSubmissionEmails } from "@/lib/email";
import { submissionSchema } from "@/lib/submission";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = submissionSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please correct the highlighted fields.",
        errors: parsed.error.flatten()
      },
      { status: 400 }
    );
  }

  try {
    const emailResult = await sendSubmissionEmails(parsed.data);

    return NextResponse.json({
      ok: true,
      email: emailResult
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while submitting your project.";

    return NextResponse.json(
      {
        ok: false,
        message
      },
      { status: 500 }
    );
  }
}
