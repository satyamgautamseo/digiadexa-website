/**
 * Digiadexa Contact & Map Configuration
 *
 * No physical street address or Google Maps embed URL is currently configured.
 * To enable the live embedded map on /contact:
 * 1. Set `businessAddress` to Digiadexa's real office address.
 * 2. Set `mapEmbedUrl` to the Google Maps "Embed a map" iframe `src` URL
 *    (e.g. "https://www.google.com/maps/embed?pb=...").
 */
export const DIGIADEXA_CONTACT_CONFIG = {
    email: "hello@digiadexa.com",
    region: "India",
    businessAddress: "",
    mapEmbedUrl: "",
    /**
     * WhatsApp Business number — digits only, include country code.
     * Example: "919876543210" for +91 98765 43210 (India).
     * Leave empty ("") to hide the WhatsApp button until a number is configured.
     */
    whatsappNumber: "919999999999", // ← REPLACE with Digiadexa's real WhatsApp Business number
};
