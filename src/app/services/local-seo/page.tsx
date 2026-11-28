import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { LocalSeoHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { localSeoConfig } from "@/utils/services/localSeoData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-local-seo");
    return buildPageMetadata(pageSeo, {
        title: "Local SEO Services | Digiadexa — Regional Visibility, Listings & Service-Area Pages",
        description:
            "Strengthen your regional search visibility with Digiadexa's Local SEO services. Local search strategy, business listings, service-area content, review workflows, and location measurement.",
        path: `${siteUrl}/services/local-seo`,
    });
}

const LocalSeoPage = () => (
    <ServicePageTemplate config={localSeoConfig} heroVisual={<LocalSeoHeroVisual />} servicePath="/services/local-seo" />
);

export default LocalSeoPage;
