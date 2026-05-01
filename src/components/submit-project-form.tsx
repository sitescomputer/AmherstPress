"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, UploadCloud, X } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { outputFormats, projectTypes } from "@/lib/content";
import {
  defaultSubmissionValues,
  submissionSchema,
  type SubmissionInput,
  type UploadedProjectFile
} from "@/lib/submission";
import { UploadDropzone } from "@/lib/uploadthing";
import { cn, formatBytes } from "@/lib/utils";

type UploadThingFile = {
  name: string;
  size?: number;
  type?: string;
  url?: string;
  ufsUrl?: string;
};

export function SubmitProjectForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<SubmissionInput>({
    resolver: zodResolver(submissionSchema),
    defaultValues: defaultSubmissionValues
  });

  const watchedUploadedFiles = useWatch({ control, name: "fileUrls" });
  const uploadedFiles = watchedUploadedFiles ?? [];
  const selectedProjectTypes = useWatch({ control, name: "projectTypes" });

  const selectedSet = useMemo(
    () => new Set(selectedProjectTypes ?? []),
    [selectedProjectTypes]
  );

  function addFiles(files: UploadThingFile[]) {
    const normalized = files.reduce<UploadedProjectFile[]>((acc, file) => {
      const url = file.ufsUrl || file.url;

      if (!url) return acc;

      acc.push({
        name: file.name,
        url,
        size: file.size,
        type: file.type
      });

      return acc;
    }, []);

    setValue("fileUrls", [...uploadedFiles, ...normalized], {
      shouldValidate: true,
      shouldDirty: true
    });
  }

  function removeFile(url: string) {
    setValue(
      "fileUrls",
      uploadedFiles.filter((file) => file.url !== url),
      { shouldValidate: true, shouldDirty: true }
    );
  }

  async function onSubmit(values: SubmissionInput) {
    setStatus("idle");
    setMessage("");

    const response = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    const result = (await response.json()) as {
      ok: boolean;
      message?: string;
      email?: { skipped?: boolean };
    };

    if (!response.ok || !result.ok) {
      setStatus("error");
      setMessage(
        result.message ||
          "Something went wrong while submitting your project. Please try again."
      );
      return;
    }

    setStatus("success");
    setMessage(
      result.email?.skipped
        ? "Your project was saved in development mode. Configure Resend to send emails."
        : "Thank you - your project has been submitted. Amherst Press will review your files and reply by email."
    );
    reset(defaultSubmissionValues);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-soft sm:p-8"
    >
      <div className="grid gap-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name" error={errors.name?.message}>
            <input
              {...register("name")}
              autoComplete="name"
              className="field-input"
              placeholder="Jane Smith"
            />
          </Field>

          <Field label="Email address" error={errors.email?.message}>
            <input
              {...register("email")}
              autoComplete="email"
              className="field-input"
              placeholder="jane@example.com"
              type="email"
            />
          </Field>
        </div>

        <Field label="Optional phone number" error={errors.phone?.message}>
          <input
            {...register("phone")}
            autoComplete="tel"
            className="field-input"
            placeholder="(555) 123-4567"
            type="tel"
          />
        </Field>

        <fieldset>
          <legend className="field-label">Project type</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {projectTypes.map((type) => (
              <label
                key={type}
                className={cn(
                  "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition",
                  selectedSet.has(type)
                    ? "border-moss bg-moss/10 text-ink"
                    : "border-ink/10 bg-paper/70 text-ink/72 hover:border-moss/40"
                )}
              >
                <input
                  {...register("projectTypes")}
                  value={type}
                  type="checkbox"
                  className="h-4 w-4 rounded border-ink/30 text-moss focus:ring-brass"
                />
                {type}
              </label>
            ))}
          </div>
          <ErrorText>{errors.projectTypes?.message}</ErrorText>
        </fieldset>

        <Field label="Project description" error={errors.description?.message}>
          <textarea
            {...register("description")}
            className="field-input min-h-36 resize-y"
            placeholder="Tell us what you would like done. Include details about the document or photo, the final format you want, and any damaged or hard-to-read areas."
          />
        </Field>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Desired final format" error={errors.desiredFormat?.message}>
            <select {...register("desiredFormat")} className="field-input">
              {outputFormats.map((format) => (
                <option key={format} value={format}>
                  {format}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Deadline or timing needs" error={errors.deadline?.message}>
            <input
              {...register("deadline")}
              className="field-input"
              placeholder="No deadline, or a date if needed"
            />
          </Field>
        </div>

        <Field label="How did you hear about Amherst Press?" error={errors.referralSource?.message}>
          <input
            {...register("referralSource")}
            className="field-input"
            placeholder="Search, referral, social media, other"
          />
        </Field>

        <fieldset>
          <legend className="field-label">
            Permission to use an anonymized before/after example
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {(["no", "yes"] as const).map((value) => (
              <label
                key={value}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-2 text-sm font-medium text-ink/76"
              >
                <input
                  {...register("allowExampleUse")}
                  value={value}
                  type="radio"
                  className="h-4 w-4 border-ink/30 text-moss focus:ring-brass"
                />
                {value === "yes" ? "Yes" : "No"}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="mb-3 flex items-center gap-2">
            <UploadCloud aria-hidden="true" className="h-5 w-5 text-moss" />
            <p className="field-label">Upload files</p>
          </div>
          <p className="mb-4 text-sm leading-6 text-ink/64">
            Upload images, scans, PDFs, or a ZIP file containing multiple items.
          </p>
          <UploadDropzone
            endpoint="projectFiles"
            onClientUploadComplete={(files) => {
              addFiles(files as UploadThingFile[]);
              setStatus("idle");
              setMessage("");
            }}
            onUploadError={(error: Error) => {
              setStatus("error");
              setMessage(error.message);
            }}
          />
          <ErrorText>{errors.fileUrls?.message}</ErrorText>

          {uploadedFiles.length ? (
            <ul className="mt-4 grid gap-3">
              {uploadedFiles.map((file) => (
                <li
                  key={file.url}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-ink">{file.name}</p>
                    <p className="text-ink/58">{formatBytes(file.size)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(file.url)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70 hover:text-oxblood focus:outline-none focus:ring-2 focus:ring-brass"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="grid gap-3 rounded-2xl bg-paper p-4">
          <label className="flex gap-3 text-sm leading-6 text-ink/78">
            <input
              {...register("rightsConfirmation")}
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-ink/30 text-moss focus:ring-brass"
            />
            <span>
              I confirm that I have the right to submit these files for
              restoration, transcription, or related services.
            </span>
          </label>
          <ErrorText>{errors.rightsConfirmation?.message}</ErrorText>

          <label className="flex gap-3 text-sm leading-6 text-ink/78">
            <input
              {...register("consent")}
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-ink/30 text-moss focus:ring-brass"
            />
            <span>
              I understand that Amherst Press will review my submitted files and
              contact me by email about this project.
            </span>
          </label>
          <ErrorText>{errors.consent?.message}</ErrorText>
        </div>

        {status !== "idle" ? (
          <div
            className={cn(
              "rounded-2xl border p-4 text-sm",
              status === "success"
                ? "border-moss/30 bg-moss/10 text-moss"
                : "border-oxblood/30 bg-oxblood/10 text-oxblood"
            )}
            role="status"
          >
            {status === "success" ? (
              <CheckCircle2 aria-hidden="true" className="mb-2 h-5 w-5" />
            ) : null}
            {message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-slateblue focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : null}
          Submit Your Project
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="field-label">{label}</span>
      {children}
      <ErrorText>{error}</ErrorText>
    </label>
  );
}

function ErrorText({ children }: { children?: React.ReactNode }) {
  if (!children) return null;

  return <p className="mt-2 text-sm font-medium text-oxblood">{children}</p>;
}
