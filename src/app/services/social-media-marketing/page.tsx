import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { SocialMediaHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { socialMediaMarketingConfig } from "@/utils/services/socialMediaMarketingData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-social-media-marketing");
    return buildPageMetadata(pageSeo, {
        title: "Social Media Marketing Services | Digiadexa — Content, Publishing & Community",
        description:
            "Build a consistent brand presence with Digiadexa's social media marketing services. Channel strategy, creative production, publishing, community management, and reporting.",
        path: `${siteUrl}/services/social-media-marketing`,
    });
}

const SocialMediaMarketingPage = () => (
    <ServicePageTemplate config={socialMediaMarketingConfig} heroVisual={<SocialMediaHeroVisual />} servicePath="/services/social-media-marketing" />
);

export default SocialMediaMarketingPage;
