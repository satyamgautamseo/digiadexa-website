import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { PerformanceMarketingHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { performanceMarketingConfig } from "@/utils/services/performanceMarketingData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-performance-marketing");
    return buildPageMetadata(pageSeo, {
        title: "Performance Marketing Services | Digiadexa — Paid Search, Social & Attribution",
        description:
            "Drive measurable leads and sales with Digiadexa's performance marketing services. Paid acquisition strategy, campaign setup, ongoing optimization, and clear attribution reporting.",
        path: `${siteUrl}/services/performance-marketing`,
    });
}

const PerformanceMarketingPage = () => (
    <ServicePageTemplate config={performanceMarketingConfig} heroVisual={<PerformanceMarketingHeroVisual />} servicePath="/services/performance-marketing" />
);

export default PerformanceMarketingPage;
