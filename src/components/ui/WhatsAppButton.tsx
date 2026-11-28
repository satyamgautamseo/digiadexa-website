'use client'
import Image from "next/image"
import { DIGIADEXA_CONTACT_CONFIG } from "@/utils/contactConfig"

/**
 * Fixed WhatsApp floating button — right side of viewport.
 *
 * Uses the genuine WhatsApp icon from /public/images/whatsapp-icon.png
 *
 * To activate: open src/utils/contactConfig.ts and set:
 *   whatsappNumber: "919876543210"   ← digits only, include country code
 *
 * Leave it as "" to hide this button until the number is configured.
 */
export default function WhatsAppButton() {
    const { whatsappNumber } = DIGIADEXA_CONTACT_CONFIG
    if (!whatsappNumber) return null

    return (
        <>
            <style>{`
                .dga-wa-btn {
                    position: fixed !important;
                    right: 24px !important;
                    bottom: 100px !important;   /* sits above the scroll-to-top circle */
                    left: auto !important;
                    top: auto !important;
                    z-index: 99998;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 58px;
                    height: 58px;
                    border-radius: 50%;
                    background: #25D366;
                    text-decoration: none;
                    border: none;
                    padding: 0;
                    cursor: pointer;
                    /* base shadow */
                    box-shadow: 0 4px 18px rgba(37,211,102,0.55);
                    transition: transform 0.2s ease;
                }
                .dga-wa-btn img {
                    width: 58px;
                    height: 58px;
                    border-radius: 50%;
                    display: block;
                    pointer-events: none;
                    object-fit: cover;
                }
                .dga-wa-btn:hover {
                    transform: scale(1.1);
                    text-decoration: none;
                }
                /* Pulse glow — skipped when user prefers reduced motion */
                @media (prefers-reduced-motion: no-preference) {
                    .dga-wa-btn {
                        animation: dgaWaPulse 2.6s ease-out infinite;
                    }
                }
                @keyframes dgaWaPulse {
                    0%   { box-shadow: 0 4px 18px rgba(37,211,102,0.55), 0 0 0 0   rgba(37,211,102,0.45); }
                    65%  { box-shadow: 0 4px 18px rgba(37,211,102,0.3),  0 0 0 18px rgba(37,211,102,0);   }
                    100% { box-shadow: 0 4px 18px rgba(37,211,102,0.55), 0 0 0 0   rgba(37,211,102,0);   }
                }
                /* Mobile — keep it right, above back-to-top */
                @media (max-width: 575px) {
                    .dga-wa-btn {
                        right: 16px !important;
                        bottom: 90px !important;
                        width: 52px;
                        height: 52px;
                    }
                    .dga-wa-btn img {
                        width: 52px;
                        height: 52px;
                    }
                }
            `}</style>

            <a
                href={`https://wa.me/${whatsappNumber}`}
                className="dga-wa-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Digiadexa on WhatsApp"
                title="Chat with us on WhatsApp"
            >
                <Image
                    src="/images/whatsapp-icon.png"
                    alt="WhatsApp"
                    width={58}
                    height={58}
                    priority={false}
                    unoptimized
                />
            </a>
        </>
    )
}
