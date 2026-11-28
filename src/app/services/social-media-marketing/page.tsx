import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { SocialMediaHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { socialMediaMarketingConfig } from "@/utils/services/socialMediaMarketingData";

export const metadata: Metadata = {
    title: "Social Media Marketing Services | Digiadexa — Content, Publishing & Community",
    description:
        "Build a consistent brand presence with Digiadexa's social media marketing services. Channel strategy, creative production, publishing, community management, and reporting.",
    alternates: {
        canonical: "/services/social-media-marketing",
    },
    openGraph: {
        title: "Social Media Marketing Services | Digiadexa",
        description:
            "Strategy-led social media content production, scheduling, community management, and monthly reporting.",
        url: "/services/social-media-marketing",
        type: "website",
    },
};

const SocialMediaMarketingPage = () => (
    <ServicePageTemplate config={socialMediaMarketingConfig} heroVisual={<SocialMediaHeroVisual />} />
);

export default SocialMediaMarketingPage;
