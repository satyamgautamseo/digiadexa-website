import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { AppDevelopmentHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { appDevelopmentConfig } from "@/utils/services/appDevelopmentData";

export const metadata: Metadata = {
    title: "App Development Services | Digiadexa — Mobile App Planning, Design & Release",
    description:
        "Launch reliable mobile apps with Digiadexa's app development services. Mobile planning, UI/UX design, iOS and Android development, QA testing, store release, and maintenance.",
    alternates: {
        canonical: "/services/app-development",
    },
    openGraph: {
        title: "App Development Services | Digiadexa",
        description:
            "End-to-end mobile app planning, design, development, QA testing, App Store release, and ongoing support.",
        url: "/services/app-development",
        type: "website",
    },
};

const AppDevelopmentPage = () => (
    <ServicePageTemplate config={appDevelopmentConfig} heroVisual={<AppDevelopmentHeroVisual />} />
);

export default AppDevelopmentPage;
