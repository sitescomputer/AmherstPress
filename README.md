# Amherst Press

Amherst Press is a service business web app for preserving old documents and photographs. It lets visitors submit project requests, upload files, describe the work they need, and send the details to the business owner for manual review and fulfillment.

The MVP should focus on trust, clear service explanations, strong SEO, and a reliable submission flow. It does not need accounts, payments, automated processing, project tracking, or an admin dashboard at launch.

## Product Goals

- Present Amherst Press as a careful, premium archival service.
- Help visitors understand photo restoration and document-to-text services quickly.
- Convert visitors into project submissions.
- Collect enough information to estimate scope and reply by email.
- Upload files securely and send the owner file links, not large email attachments.
- Build a fast, accessible, responsive site with strong SEO foundations.

## Target Users

- Individuals with family photos, letters, certificates, scrapbooks, or old documents.
- Genealogy and family-history researchers.
- Collectors and local historians.
- Churches, libraries, community groups, clubs, and small organizations with archival material.

## Core Services

### Document to Text

- Document OCR cleanup
- Handwritten document transcription
- Historical letter transcription
- Newspaper and article text extraction
- Searchable PDF creation
- Archive formatting

### Photo Restoration

- Old photo restoration
- Scratch, dust, and tear repair
- Missing area reconstruction
- Portrait cleanup
- Black-and-white photo colorization
- Faded photo enhancement

## Recommended Tech Stack

- **Framework:** Next.js App Router
- **Language:** TypeScript
- **UI:** React, Tailwind CSS, optional shadcn/ui
- **Forms:** React Hook Form
- **Validation:** Zod
- **Uploads:** UploadThing
- **Email:** Resend for owner notifications and user confirmation emails
- **Hosting:** Vercel
- **Analytics:** Vercel Analytics, Plausible, or Google Analytics
- **SEO:** Next.js Metadata API, sitemap, robots.txt, Open Graph metadata, JSON-LD where useful

## Commands

These commands assume the app is implemented as a Node/Next.js project.

```bash
npm install
npm run dev
npm run build
npm test
npm run lint
```

## Environment Variables

The MVP uses UploadThing for uploads and Resend for email. It may need:

```env
RESEND_API_KEY=
OWNER_EMAIL=aaron@sitescomputer.com
NEXT_PUBLIC_SITE_URL=

# UploadThing
UPLOADTHING_TOKEN=

# Optional spam protection
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
```

Never commit real secrets to the repository. Keep `OWNER_EMAIL` in the environment so the recipient can be changed without code changes.

## Site Map

Launch pages:

- **Home:** Landing page with service overview and project submission CTA.
- **Services:** Detailed explanation of document-to-text and photo restoration services.
- **Submit a Project:** Main inquiry form with file upload.
- **Examples:** Before-and-after examples, mock samples, or approved client work.
- **FAQ:** Common questions about file types, pricing, timing, privacy, and quality.
- **Privacy Policy:** How submitted files and contact information are handled.
- **Terms of Service:** Service limits, client responsibilities, and rights.
- **Contact:** Contact information and link to the submission form.

## Submission Form Requirements

Required fields:

- Full name
- Email address
- Project type
- Project description
- At least one uploaded file
- Consent checkbox

Optional fields:

- Phone number
- Desired final format
- Deadline or timing needs
- Permission to use anonymized before/after example
- How the user heard about Amherst Press

Accepted upload types:

- JPG
- PNG
- TIFF
- PDF
- HEIC, if supported
- ZIP for batches or folders

## Submission Flow

1. User opens the Submit a Project page.
2. User enters contact information.
3. User selects one or more project types.
4. User describes the requested restoration, transcription, cleanup, rebuilding, or colorization.
5. User uploads files.
6. User confirms consent.
7. Files upload to secure storage.
8. Owner receives an email with project details and file download links.
9. User sees a success state.
10. User receives a confirmation email.

## Email Notifications

### Owner Email

Send owner notifications to `OWNER_EMAIL`. The initial value should be `aaron@sitescomputer.com`, but it must stay configurable through the environment.

Subject example:

```text
New Amherst Press Project Submission from [Name]
```

Include:

- Name
- Email
- Phone, if provided
- Project type
- Description
- Desired format
- Deadline
- File links
- Consent status
- Submission timestamp

### User Confirmation Email

Subject example:

```text
Amherst Press received your project submission
```

The message should confirm that Amherst Press received the files and description, and that the owner will reply by email with next steps.

## Validation and Error Handling

- Validate required fields before submission.
- Validate email format.
- Restrict allowed file types.
- Limit individual file size and total upload size.
- Show upload progress for large files.
- Disable submit while uploading or sending.
- Show clear, friendly errors.
- Do not fail silently.

Example error message:

```text
Something went wrong while submitting your project. Please try again, or email Amherst Press directly if the problem continues.
```

## Privacy and Security

Users may upload sensitive family, legal, personal, or historical materials. Treat all uploaded content with care.

- Store files with UploadThing.
- Use provider access controls or private file settings when available.
- Do not attach large files directly to email.
- Do not expose bucket paths publicly.
- Validate and sanitize form input.
- Add spam protection such as Turnstile or reCAPTCHA.
- Rate-limit submissions.
- Keep files only as long as needed.
- Do not use submitted work publicly without explicit permission.

## SEO Requirements

Recommended homepage title:

```text
Amherst Press | Old Photo Restoration & Document to Text Services
```

Recommended homepage description:

```text
Amherst Press restores old photos, colorizes black-and-white images, and converts historical documents, letters, scans, and PDFs into clean digital text.
```

Primary keywords:

- old photo restoration service
- photo restoration and colorization
- restore damaged photos
- black and white photo colorization
- document OCR cleanup
- old document transcription
- handwritten document transcription service
- convert old documents to text
- searchable PDF from scanned documents
- historical document transcription

SEO checklist:

- Add unique page titles and meta descriptions.
- Add Open Graph metadata.
- Add `sitemap.xml`.
- Add `robots.txt`.
- Use semantic headings.
- Add descriptive alt text for meaningful images.
- Add internal links between Home, Services, Submit, and FAQ.
- Add FAQ schema where appropriate.

## Accessibility Requirements

- Use clear labels for every input.
- Keep form controls keyboard accessible.
- Use high color contrast.
- Use readable body text sizes.
- Show visible focus states.
- Provide helpful validation messages.
- Avoid relying only on color for status.
- Use real buttons for actions.
- Preserve proper heading order.
- Add alt text for meaningful images.

## Responsive Design Requirements

The app should work well on phones, tablets, laptops, and desktop monitors.

Mobile priorities:

- CTA visible early.
- Full-width form fields.
- Upload area easy to tap.
- No tiny text.
- No crowded before-and-after comparisons.
- Optional sticky submit CTA.

## Visual Direction

The design should feel like a modern archival studio: calm, editorial, warm, and tactile.

Recommended direction:

- Cream or warm off-white background.
- Deep ink, charcoal, or dark navy text.
- Muted gold, sepia, or forest green accents.
- Serif display headings with clean sans-serif body text.
- Subtle paper texture or archival grid accents.
- Before-and-after image treatments where possible.
- Generous whitespace.
- Soft card shadows and modest rounded corners.

## MVP Scope

Included:

- Homepage
- Services overview
- Examples page
- FAQ page
- Contact page
- Submission form
- File upload
- Owner email notification
- User confirmation email
- User confirmation state
- Privacy and terms pages
- SEO metadata
- Responsive design
- Accessibility-conscious UI
- Basic analytics

Not included:

- User accounts
- Online payment
- Automated quotes
- Automated OCR or AI processing
- Real-time project tracking
- Admin dashboard
- Customer file library
- Messaging system
- Subscription plans

## Testing Checklist

- Test desktop layout.
- Test mobile layout.
- Test required form validation.
- Test valid and invalid email input.
- Test accepted and rejected file types.
- Test upload size limits.
- Test upload progress state.
- Test disabled submit state.
- Test owner email delivery.
- Test confirmation email delivery.
- Test success and error states.
- Test keyboard navigation.
- Test basic screen reader labels.
- Run Lighthouse and target:
  - Performance: 90+
  - Accessibility: 95+
  - SEO: 95+
  - Best Practices: 90+

## Future Enhancements

- Payment links or checkout
- Project quote builder
- Client portal
- Automated status updates
- Before-and-after gallery
- Testimonials
- Blog articles for SEO
- Local landing pages
- Bulk archive submission workflow
- Admin dashboard
- File expiration controls
- CRM integration
- Newsletter signup
- Gift restoration packages

## Success Criteria

The MVP is successful if:

- A visitor understands what Amherst Press offers within five seconds.
- A visitor can submit a project from desktop or mobile without confusion.
- Uploaded files are reliably stored and linked in the owner email.
- The owner receives enough information to reply manually.
- The site has strong SEO foundations at launch.
- The design feels trustworthy enough for users to upload personal archival materials.
