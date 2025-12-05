export type SiteTheme = {
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  headingFont?: string; // CSS font-family for headings
  bodyFont?: string; // CSS font-family for body
};

export type SiteImages = {
  hero?: string; // URL or relative path in public/
  gallery?: string[]; // additional images
  logoFlower?: string; // optional small floral mark for logo
};

export type SiteContent = {
  title: string;
  coupleNames: string;
  weddingDate?: string;
  location?: string;
  welcomeMessage: string;
  monogram?: {
    leftInitial: string;
    rightInitial: string;
  };
};

export type SiteConfig = {
  theme: SiteTheme;
  images: SiteImages;
  content: SiteContent;
};

// Edit values below to customize your site
export const siteConfig: SiteConfig = {
  theme: {
    backgroundColor: "#fff9f6",
    textColor: "#2b2b2b",
    accentColor: "#b57b8a",
    headingFont: "'Cinzel', serif",
    bodyFont: "'Cormorant Garamond', serif",
  },
  images: {
    hero: "/main_4.JPEG", // banner image behind the names box
    gallery: [
      "/main_1.JPEG",
      "/main_2.JPEG",
      "/main_3.JPEG",
      "/main_5.JPEG",
    ],
    logoFlower: "/flower.png", // optional: add to public/ or remove
  },
  content: {
    title: "Tying the Knot",
    coupleNames: "Kat & Kev",
    weddingDate: "October 2nd, 2026",
    location: "La Roche-Chalais, France",
    welcomeMessage:
      "Hi everyone! We're so excited to celebrate with you. Here you'll find details and updates as the big day approaches, including RSVP and location details. Please reach out to us if you have any questions!",
    monogram: {
      leftInitial: "K",
      rightInitial: "K",
    },
  },
};


