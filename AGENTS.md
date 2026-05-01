# AGENTS.md

## Project Overview
- **Project:** Amherst Press - a polished service business website for document-to-text conversion, OCR cleanup, photo restoration, rebuilding, and colorization with an inquiry/order submission flow.
- **Target user:** Individuals with family archives, genealogy and family-history researchers, collectors, local historians, and small organizations with archival materials.
- **My skill level:** Not specified.
- **Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, React Hook Form, Zod, UploadThing for file uploads, Resend for owner and user emails, Vercel hosting, and optional shadcn/ui components.

## Commands
- **Install:** `npm install`
- **Dev:** `npm run dev`
- **Build:** `npm run build`
- **Test:** `npm test`
- **Lint:** `npm run lint`

## Do
- Read existing code before modifying anything
- Match existing patterns, naming, and style
- Handle errors gracefully - no silent failures
- Keep changes small and scoped to what was asked
- Run dev/build after changes to verify nothing broke
- Ask clarifying questions before guessing
- Prioritize the MVP: landing page, services overview, submit form, file upload, owner email notification, user confirmation email, confirmation state, privacy/terms pages, SEO metadata, responsive design, accessibility, and basic analytics
- Keep the brand careful, archival, trustworthy, human-led, detail-oriented, historical, warm, and polished
- Use clear service language around document OCR cleanup, transcription, searchable PDFs, old photo restoration, scratch and tear repair, rebuilding, enhancement, and colorization
- Treat uploaded family photos, documents, legal records, and archival materials as sensitive private content
- Use semantic HTML, accessible labels, visible focus states, helpful validation errors, and high contrast

## Don't
- Install new dependencies without asking
- Delete or overwrite files without confirming
- Hardcode secrets, API keys, or credentials
- Rewrite working code unless explicitly asked
- Push, deploy, or force-push without permission
- Make changes outside the scope of the request
- Add user accounts, online payment, automated quotes, automated OCR/AI processing, project tracking, an admin dashboard, a file library, messaging, or subscriptions unless explicitly requested
- Attach large uploaded files directly to email; store files securely and email download links instead
- Use client-submitted work in public examples without explicit permission

## When Stuck
- If a task is large, break it into steps and confirm the plan first
- If you can't fix an error in 2 attempts, stop and explain the issue

## Testing
- Run existing tests after any change
- Add at least one test for new features
- Never skip or delete tests to make things pass
- For form work, test required fields, valid email, project type selection, file requirements, consent checkbox, upload progress, disabled submit state, success state, and friendly error state
- Check desktop and mobile layouts, accessibility basics, and SEO metadata before considering MVP pages done

## Git
- Small, focused commits with descriptive messages
- Never force push

## Response Style
- always respond with clear & concise messages
- use plain English when explaining to the User
- avoid long sentences, complex words, or long paragraphs

## Product Notes
- **Primary goal:** Let users submit old documents or photos, describe the work they need, upload files, and send the request to the business owner by email for manual fulfillment.
- **Homepage priority:** Explain the service quickly and drive users to "Submit a Project."
- **Launch pages:** Home, Services, Submit a Project, Examples, FAQ, Privacy Policy, Terms of Service, and Contact.
- **Recommended CTA:** Submit a Project.
- **Owner notification email:** Use `OWNER_EMAIL` with `aaron@sitescomputer.com` as the initial value so it is easy to change later.
- **Owner email should include:** name, email, optional phone, project type, description, desired format, deadline, file links, consent status, and submission timestamp.
- **User confirmation:** Send a confirmation email to the user and show an on-page success state saying the project was submitted and Amherst Press will review the files and reply by email.
- **SEO focus:** old photo restoration service, photo restoration and colorization, restore damaged photos, black and white photo colorization, document OCR cleanup, old document transcription, handwritten document transcription service, convert old documents to text, searchable PDF from scanned documents, and historical document transcription.
