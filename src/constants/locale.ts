export const DEFAULT_LOCALE = "en-GB";
export const SUPPORTED_LOCALES = ["en-GB", "pt-PT"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
