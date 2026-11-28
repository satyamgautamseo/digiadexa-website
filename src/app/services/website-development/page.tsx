import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { WebsiteDevelopmentHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { websiteDevelopmentConfig } from "@/utils/services/websiteDevelopmentData";

export const metadata: Metadata = {
    title: "Website Development Services | Digiadexa — Responsive Websites, UX & CMS",
    description:
        "Build a fast, conversion-ready website with Digiadexa's website development services. Custom business websites, landing pages, UX design, CMS setup, integrations, and support.",
    alternates: {
        canonical: "/services/website-development",
    },
    openGraph: {
        title: "Website Development Services | Digiadexa",
        description:
            "Responsive business websites and landing pages engineered for clarity, speed, CMS control, and marketing integrations.",
        url: "/services/website-development",
        type: "website",
    },
};

const WebsiteDevelopmentPage = () => (
    <ServicePageTemplate config={websiteDevelopmentConfig} heroVisual={<WebsiteDevelopmentHeroVisual />} />
);

export default WebsiteDevelopmentPage;
