import {
  ArchiveRestore,
  ClipboardCheck,
  FileSearch,
  ImagePlus,
  MailCheck,
  Palette,
  ScanText,
  ShieldCheck,
  UploadCloud
} from "lucide-react";

export const trustSignals = [
  {
    icon: ShieldCheck,
    title: "Careful handling",
    text: "Personal photos, letters, and records are reviewed with discretion."
  },
  {
    icon: ClipboardCheck,
    title: "Human-led review",
    text: "Every submission is read before next steps, pricing, or timing are suggested."
  },
  {
    icon: MailCheck,
    title: "Clear email follow-up",
    text: "You receive a direct reply after your files and project notes are reviewed."
  }
];

export const coreServices = [
  {
    icon: ScanText,
    title: "Document to Text",
    href: "/services#document-to-text",
    summary:
      "Convert letters, articles, records, scans, and PDFs into clean digital text.",
    items: [
      "Document OCR cleanup",
      "Handwritten transcription",
      "Searchable PDF creation",
      "Historical letter formatting"
    ]
  },
  {
    icon: ImagePlus,
    title: "Photo Restoration",
    href: "/services#photo-restoration",
    summary:
      "Repair, rebuild, enhance, and colorize damaged, faded, or black-and-white images.",
    items: [
      "Scratch and tear repair",
      "Missing area reconstruction",
      "Portrait cleanup",
      "Black-and-white colorization"
    ]
  }
];

export const processSteps = [
  {
    icon: UploadCloud,
    title: "Upload your files",
    text: "Add images, scans, PDFs, or a ZIP file with multiple items."
  },
  {
    icon: FileSearch,
    title: "Describe the project",
    text: "Share what you want restored, transcribed, rebuilt, or colorized."
  },
  {
    icon: MailCheck,
    title: "Receive a personal reply",
    text: "Amherst Press reviews your materials and follows up by email."
  }
];

export const useCases = [
  "Restore a torn family portrait",
  "Colorize a black-and-white wedding photo",
  "Convert handwritten letters into readable text",
  "Clean up scans of historical records",
  "Rebuild missing parts of a damaged image",
  "Create a searchable PDF from old documents"
];

export const detailedServices = [
  {
    id: "document-to-text",
    icon: ArchiveRestore,
    title: "Old Document to Text Services",
    intro:
      "Turn scans, photographs, letters, articles, and historical documents into clean, readable digital text.",
    bullets: [
      "OCR cleanup for printed scans and PDFs",
      "Handwritten letter and diary transcription",
      "Historical newspaper and article extraction",
      "Searchable PDF creation",
      "Archive formatting for Word, plain text, or PDF delivery"
    ],
    guidelines:
      "Best results come from flat, well-lit scans or photos where all page edges are visible."
  },
  {
    id: "photo-restoration",
    icon: Palette,
    title: "Photo Restoration, Rebuilding, and Colorization",
    intro:
      "Restore damaged, faded, or black-and-white photographs with careful human attention.",
    bullets: [
      "Scratch, dust, crease, and tear cleanup",
      "Faded photo contrast and tone improvement",
      "Missing area reconstruction",
      "Portrait cleanup and background repair",
      "Natural colorization for black-and-white images"
    ],
    guidelines:
      "Upload the highest-resolution version you have. Original scans are better than screenshots."
  }
];

export const examples = [
  {
    title: "Family Portrait Cleanup",
    type: "Photo restoration",
    text: "Dust, fading, and scratches are reduced while preserving the original family portrait character.",
    image: "familyPhoto"
  },
  {
    title: "Historic Letter Transcription",
    type: "Document to text",
    text: "Difficult handwriting is reviewed and converted into readable digital text or a formatted document.",
    image: "handwrittenLetter"
  },
  {
    title: "Portrait Enhancement",
    type: "Photo rebuilding",
    text: "Aging portraits can be cleaned, repaired, and prepared for digital sharing or printing.",
    image: "portrait"
  }
] as const;

export const faqs = [
  {
    question: "What kinds of files can I upload?",
    answer:
      "JPG, PNG, TIFF, PDF, HEIC, and ZIP files are supported for the MVP. ZIP files are useful for folders or batches."
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is reviewed individually. After you submit files and describe the work, Amherst Press replies with availability, questions, and an estimate when applicable."
  },
  {
    question: "Will my files be used in public examples?",
    answer:
      "No. Client-submitted work is not used publicly unless you give explicit permission."
  },
  {
    question: "Can you work with handwriting?",
    answer:
      "Yes. Amherst Press can review handwritten letters, diaries, notes, and historical documents, then convert them into readable digital text."
  },
  {
    question: "Can you colorize black-and-white photos?",
    answer:
      "Yes. Colorization can be requested for black-and-white images, with attention to preserving the original character of the photo."
  },
  {
    question: "How should I prepare files?",
    answer:
      "Use the highest-resolution scans or photos available. Keep documents flat, well lit, and uncropped when possible."
  }
];

export const projectTypes = [
  "Document to text / OCR cleanup",
  "Handwritten transcription",
  "Searchable PDF",
  "Photo restoration",
  "Photo rebuilding",
  "Photo colorization",
  "Not sure / need advice"
] as const;

export const outputFormats = [
  "Word document",
  "Plain text",
  "PDF",
  "Restored image",
  "Colorized image",
  "Unsure"
] as const;
