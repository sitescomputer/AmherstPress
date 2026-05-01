import { Resend } from "resend";
import { siteConfig } from "@/lib/constants";
import type { SubmissionInput } from "@/lib/submission";
import { escapeHtml, formatBytes } from "@/lib/utils";

function row(label: string, value: string) {
  return `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e8dcc8;color:#17212b">${escapeHtml(
    label
  )}</th><td style="padding:8px 12px;border-bottom:1px solid #e8dcc8;color:#27384f">${value}</td></tr>`;
}

function fileList(data: SubmissionInput) {
  return data.fileUrls
    .map(
      (file) =>
        `<li><a href="${escapeHtml(file.url)}">${escapeHtml(file.name)}</a> <span style="color:#667085">(${escapeHtml(
          formatBytes(file.size)
        )})</span></li>`
    )
    .join("");
}

function ownerHtml(data: SubmissionInput, submittedAt: string) {
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#17212b">
      <h1 style="font-family:Georgia,serif">New Amherst Press Project Submission</h1>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:720px">
        ${row("Name", escapeHtml(data.name))}
        ${row("Email", `<a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>`)}
        ${row("Phone", escapeHtml(data.phone || "Not provided"))}
        ${row("Project type", escapeHtml(data.projectTypes.join(", ")))}
        ${row("Desired format", escapeHtml(data.desiredFormat || "Unsure"))}
        ${row("Deadline", escapeHtml(data.deadline || "Not specified"))}
        ${row("Example permission", escapeHtml(data.allowExampleUse))}
        ${row("Rights confirmed", data.rightsConfirmation ? "Yes" : "No")}
        ${row("Consent", data.consent ? "Yes" : "No")}
        ${row("Referral source", escapeHtml(data.referralSource || "Not provided"))}
        ${row("Submitted", escapeHtml(submittedAt))}
      </table>
      <h2 style="font-family:Georgia,serif">Project description</h2>
      <p>${escapeHtml(data.description).replaceAll("\n", "<br />")}</p>
      <h2 style="font-family:Georgia,serif">Uploaded files</h2>
      <ul>${fileList(data)}</ul>
    </div>
  `;
}

function ownerText(data: SubmissionInput, submittedAt: string) {
  return [
    `New Amherst Press Project Submission from ${data.name}`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Project type: ${data.projectTypes.join(", ")}`,
    `Desired format: ${data.desiredFormat || "Unsure"}`,
    `Deadline: ${data.deadline || "Not specified"}`,
    `Example permission: ${data.allowExampleUse}`,
    `Rights confirmed: ${data.rightsConfirmation ? "Yes" : "No"}`,
    `Consent: ${data.consent ? "Yes" : "No"}`,
    `Referral source: ${data.referralSource || "Not provided"}`,
    `Submitted: ${submittedAt}`,
    "",
    "Project description:",
    data.description,
    "",
    "Uploaded files:",
    ...data.fileUrls.map(
      (file) => `- ${file.name} (${formatBytes(file.size)}): ${file.url}`
    )
  ].join("\n");
}

function userHtml(data: SubmissionInput) {
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#17212b">
      <h1 style="font-family:Georgia,serif">Amherst Press received your project submission</h1>
      <p>Thank you for submitting your project. Your files and description have been received.</p>
      <p>Amherst Press will review the materials and reply by email with next steps.</p>
      <h2 style="font-family:Georgia,serif">Project summary</h2>
      <ul>
        <li><strong>Project type:</strong> ${escapeHtml(data.projectTypes.join(", "))}</li>
        <li><strong>Desired format:</strong> ${escapeHtml(data.desiredFormat || "Unsure")}</li>
        <li><strong>Files received:</strong> ${data.fileUrls.length}</li>
      </ul>
    </div>
  `;
}

function userText(data: SubmissionInput) {
  return [
    "Amherst Press received your project submission",
    "",
    "Thank you for submitting your project. Your files and description have been received.",
    "Amherst Press will review the materials and reply by email with next steps.",
    "",
    `Project type: ${data.projectTypes.join(", ")}`,
    `Desired format: ${data.desiredFormat || "Unsure"}`,
    `Files received: ${data.fileUrls.length}`
  ].join("\n");
}

export async function sendSubmissionEmails(data: SubmissionInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.RESEND_FROM_EMAIL || "Amherst Press <onboarding@resend.dev>";
  const ownerEmail = siteConfig.ownerEmail;
  const submittedAt = new Date().toISOString();

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY is not configured.");
    }

    return {
      skipped: true,
      reason: "RESEND_API_KEY is not configured in this development environment."
    };
  }

  const resend = new Resend(apiKey);

  const [ownerResult, userResult] = await Promise.all([
    resend.emails.send({
      from,
      to: [ownerEmail],
      replyTo: data.email,
      subject: `New Amherst Press Project Submission from ${data.name}`,
      html: ownerHtml(data, submittedAt),
      text: ownerText(data, submittedAt)
    }),
    resend.emails.send({
      from,
      to: [data.email],
      replyTo: ownerEmail,
      subject: "Amherst Press received your project submission",
      html: userHtml(data),
      text: userText(data)
    })
  ]);

  if (ownerResult.error || userResult.error) {
    throw new Error(
      ownerResult.error?.message ||
        userResult.error?.message ||
        "Email delivery failed."
    );
  }

  return {
    skipped: false,
    ownerMessageId: ownerResult.data?.id,
    userMessageId: userResult.data?.id
  };
}

