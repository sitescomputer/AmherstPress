export const siteConfig = {
  name: "Amherst Press",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://amherstpress.com",
  description:
    "Old photo restoration, colorization, OCR cleanup, and document-to-text services for family archives and historical materials.",
  ownerEmail: process.env.OWNER_EMAIL || "aaron@sitescomputer.com",
  contactEmail: process.env.OWNER_EMAIL || "aaron@sitescomputer.com"
};

export const routes = [
  { href: "/services", label: "Services" },
  { href: "/examples", label: "Examples" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

export const submitRoute = { href: "/submit", label: "Submit a Project" };

export const acceptedFileTypes = ["JPG", "PNG", "TIFF", "PDF", "HEIC", "ZIP"];

export const imageAssets = {
  familyPhoto:
    "https://upload.wikimedia.org/wikipedia/commons/3/35/Family_photograph_1965.jpg",
  handwrittenLetter:
    "https://upload.wikimedia.org/wikipedia/commons/1/19/Cesare_Borgia%2C_handwritten_letter_1.jpg",
  portrait:
    "https://upload.wikimedia.org/wikipedia/commons/c/c5/Stephen_Head_Farnam.jpg"
};

export const imageCredits = [
  {
    title: "Family photograph 1965",
    href: "https://commons.wikimedia.org/wiki/File:Family_photograph_1965.jpg",
    note: "Public domain image via Wikimedia Commons"
  },
  {
    title: "Cesare Borgia handwritten letter",
    href: "https://commons.wikimedia.org/wiki/File:Cesare_Borgia,_handwritten_letter_1.jpg",
    note: "Public domain image via Wikimedia Commons"
  },
  {
    title: "Stephen Head Farnam portrait",
    href: "https://commons.wikimedia.org/wiki/File:Stephen_Head_Farnam.jpg",
    note: "Public domain image via Wikimedia Commons"
  }
];

