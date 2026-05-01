import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Amherst Press handles submitted files, contact information, project descriptions, and privacy requests."
};

const sections = [
  {
    title: "Information collected",
    text: "Amherst Press collects the information you submit through the project form, including your name, email address, optional phone number, project type, project description, desired output format, deadline, uploaded file links, consent confirmations, and submission timestamp."
  },
  {
    title: "Why files are uploaded",
    text: "Uploaded files are used to review your project request, understand the condition of the materials, estimate scope, and communicate next steps. Files may include family photos, historical documents, legal records, or other sensitive personal materials."
  },
  {
    title: "How files are stored",
    text: "Files are uploaded through the configured upload provider and linked in the owner notification email. Amherst Press avoids sending large attachments directly by email. Access controls and provider security settings should be used wherever available."
  },
  {
    title: "How long files are retained",
    text: "Files should be kept only as long as needed to review the request, complete agreed work, meet recordkeeping needs, or resolve follow-up questions. Users may request deletion by email."
  },
  {
    title: "Sharing and public examples",
    text: "Amherst Press does not sell submitted information. Submitted files are not used in public examples, galleries, or marketing unless the client gives explicit permission."
  },
  {
    title: "Third-party providers",
    text: "The app may use service providers for hosting, file uploads, transactional email, analytics, and spam protection. These providers process information only as needed to operate the website and submission flow."
  }
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="Submitted materials are treated with care and discretion."
        text="This policy explains how Amherst Press handles project details, contact information, and uploaded files."
      />
      <section className="bg-white py-20">
        <Container className="grid gap-6">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-3xl border border-ink/10 bg-paper p-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                {section.title}
              </h2>
              <p className="mt-3 leading-7 text-ink/68">{section.text}</p>
            </article>
          ))}
          <div className="rounded-3xl bg-ink p-6 text-white">
            <h2 className="font-serif text-2xl font-semibold">
              Deletion requests
            </h2>
            <p className="mt-3 leading-7 text-white/72">
              To ask about your submitted materials or request deletion, email{" "}
              <a
                className="font-semibold text-parchment hover:text-white"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

