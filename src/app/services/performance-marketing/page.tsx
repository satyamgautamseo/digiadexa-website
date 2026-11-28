import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { PerformanceMarketingHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { performanceMarketingConfig } from "@/utils/services/performanceMarketingData";

export const metadata: Metadata = {
    title: "Performance Marketing Services | Digiadexa — Paid Search, Social & Attribution",
    description:
        "Drive measurable leads and sales with Digiadexa's performance marketing services. Paid acquisition strategy, campaign setup, ongoing optimization, and clear attribution reporting.",
    alternates: {
        canonical: "/services/performance-marketing",
    },
    openGraph: {
        title: "Performance Marketing Services | Digiadexa",
        description:
            "Paid acquisition campaigns across search and social channels with disciplined testing and accurate lead/sales tracking.",
        url: "/services/performance-marketing",
        type: "website",
    },
};

const PerformanceMarketingPage = () => (
    <ServicePageTemplate config={performanceMarketingConfig} heroVisual={<PerformanceMarketingHeroVisual />} />
);

export default PerformanceMarketingPage;
