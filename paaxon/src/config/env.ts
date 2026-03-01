/**
 * Centralized app config from environment variables.
 * Use this instead of reading import.meta.env directly.
 */

const getEnv = (key: string, fallback: string): string =>
  (import.meta.env[key] as string | undefined)?.trim() || fallback;

export const appConfig = {
  whatsappNumber: getEnv("VITE_WHATSAPP_NUMBER", "919962264760"),
  /** Set in .env for Contact/Course/Internship forms (web3forms.com) */
  web3FormsAccessKey: getEnv("VITE_WEB3FORMS_ACCESS_KEY", ""),
  baseUrl: getEnv("VITE_BASE_URL", ""),
} as const;

export const whatsappUrl = `https://wa.me/${appConfig.whatsappNumber}`;
