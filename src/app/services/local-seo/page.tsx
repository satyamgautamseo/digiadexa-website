import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { LocalSeoHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { localSeoConfig } from "@/utils/services/localSeoData";

export const metadata: Metadata = {
    title: "Local SEO Services | Digiadexa — Regional Visibility, Listings & Service-Area Pages",
    description:
        "Strengthen your regional search visibility with Digiadexa's Local SEO services. Local search strategy, business listings, service-area content, review workflows, and location measurement.",
    alternates: {
        canonical: "/services/local-seo",
    },
    openGraph: {
        title: "Local SEO Services | Digiadexa",
        description:
            "Help nearby customers find your business through accurate listings, helpful service-area pages, and transparent local tracking.",
        url: "/services/local-seo",
        type: "website",
    },
};

const LocalSeoPage = () => (
    <ServicePageTemplate config={localSeoConfig} heroVisual={<LocalSeoHeroVisual />} />
);

export default LocalSeoPage;
