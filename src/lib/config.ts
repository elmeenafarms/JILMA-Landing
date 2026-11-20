// src/lib/config.ts
export const SYSTEM_CONFIG = {
  name: "JILMA",
  fullName: "Jigawa Livestock Management Application",
  tagline: "Jigawa Livestock Management Application",
  supportEmail: "support@jlms.ng",
  supportUrl: "/support",
  termsUrl: "/terms",
  privacyUrl: "/privacy",
  logo: "/uploads/logo.webp",
} as const;

export type SystemConfig = typeof SYSTEM_CONFIG;