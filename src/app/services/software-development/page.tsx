import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { SoftwareDevelopmentHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { softwareDevelopmentConfig } from "@/utils/services/softwareDevelopmentData";

export const metadata: Metadata = {
    title: "Software Development Services | Digiadexa — Custom Web Portals & Workflow Tools",
    description:
        "Streamline operations with Digiadexa's custom software development services. Web software, client portals, workflow tools, API integrations, and ongoing maintenance.",
    alternates: {
        canonical: "/services/software-development",
    },
    openGraph: {
        title: "Software Development Services | Digiadexa",
        description:
            "Custom web software, client portals, internal workflow tools, and system integrations built around your operations.",
        url: "/services/software-development",
        type: "website",
    },
};

const SoftwareDevelopmentPage = () => (
    <ServicePageTemplate config={softwareDevelopmentConfig} heroVisual={<SoftwareDevelopmentHeroVisual />} />
);

export default SoftwareDevelopmentPage;
