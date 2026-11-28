import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { DIGIADEXA_CONTACT_CONFIG } from "@/utils/contactConfig";
import type { FaqItem } from "@/lib/sanitize";

export function getSiteUrl(): string {
    return (process.env.NEXT_PUBLIC_SITE_URL || "https://digiadexa.com").replace(/\/$/, "");
}

export interface SiteSettingsData {
    businessName: string;
    email: string | null;
    phone: string | null;
    whatsappNumber: string | null;
    businessAddress: string | null;
    serviceArea: string | null;
    openingHours: string | null;
    mapEmbedUrl: string | null;
    logoHeaderUrl: string | null;
    logoFooterUrl: string | null;
    facebookUrl: string | null;
    instagramUrl: string | null;
    linkedinUrl: string | null;
    twitterUrl: string | null;
    youtubeUrl: string | null;
    defaultSeoTitleSuffix: string | null;
    defaultMetaDesc: string | null;
    defaultOgImage: string | null;
    defaultOgImageAlt: string | null;
    localBusinessVerified: boolean;
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
    const defaults: SiteSettingsData = {
        businessName: "Digiadexa",
        email: DIGIADEXA_CONTACT_CONFIG.email || null,
        phone: DIGIADEXA_CONTACT_CONFIG.phone || null,
        whatsappNumber: null,
        businessAddress: DIGIADEXA_CONTACT_CONFIG.businessAddress || null,
        serviceArea: DIGIADEXA_CONTACT_CONFIG.region || "India",
        openingHours: null,
        mapEmbedUrl: DIGIADEXA_CONTACT_CONFIG.mapEmbedUrl || null,
        logoHeaderUrl: "/images/logos/logo-header.png",
        logoFooterUrl: "/images/logos/logo-footer.png",
        facebookUrl: null,
        instagramUrl: null,
        linkedinUrl: null,
        twitterUrl: null,
        youtubeUrl: null,
        defaultSeoTitleSuffix: " | Digiadexa",
        defaultMetaDesc: null,
        defaultOgImage: null,
        defaultOgImageAlt: null,
        localBusinessVerified: false,
    };

    try {
        const row = await prisma.siteSetting.findFirst();
        if (!row) return defaults;
        return {
            ...defaults,
            ...row,
        };
    } catch {
        return defaults;
    }
}

export function getLocalBusinessReadiness(settings: SiteSettingsData): {
    ready: boolean;
    missingFields: string[];
} {
    const missing: string[] = [];
    if (!settings.businessName?.trim()) missing.push("Business Name");
    if (!settings.phone?.trim()) missing.push("Verified Phone Number");
    if (!settings.email?.trim()) missing.push("Business Email");
    if (!settings.businessAddress?.trim()) missing.push("Verified Public Street Address");
    if (!settings.openingHours?.trim()) missing.push("Opening Hours");
    if (!settings.localBusinessVerified) missing.push("Admin Verification Checkbox");

    return {
        ready: missing.length === 0,
        missingFields: missing,
    };
}

export async function getPageContent(pageKey: string) {
    try {
        return await prisma.pageContent.findUnique({ where: { pageKey } });
    } catch {
        return null;
    }
}

export interface SeoInput {
    seoTitle?: string | null;
    metaDescription?: string | null;
    canonicalUrl?: string | null;
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: string | null;
    ogImageAlt?: string | null;
    noIndex?: boolean;
    noFollow?: boolean;
}

export function buildPageMetadata(
    seo: SeoInput | null | undefined,
    fallback: {
        title: string;
        description: string;
        path: string;
        ogType?: "website" | "article";
        image?: string | null;
    }
): Metadata {
    const siteUrl = getSiteUrl();
    const title = seo?.seoTitle?.trim() || fallback.title;
    const description = seo?.metaDescription?.trim() || fallback.description;
    const canonicalPath = seo?.canonicalUrl?.trim() || fallback.path;
    const canonical = canonicalPath.startsWith("http")
        ? canonicalPath
        : `${siteUrl}${canonicalPath.startsWith("/") ? "" : "/"}${canonicalPath}`;

    const ogTitle = seo?.ogTitle?.trim() || title;
    const ogDescription = seo?.ogDescription?.trim() || description;
    const ogImage = seo?.ogImage?.trim() || fallback.image || undefined;

    return {
        title,
        description,
        alternates: { canonical },
        robots: {
            index: !(seo?.noIndex ?? false),
            follow: !(seo?.noFollow ?? false),
        },
        openGraph: {
            title: ogTitle,
            description: ogDescription,
            url: canonical,
            type: fallback.ogType || "website",
            ...(ogImage
                ? {
                      images: [
                          {
                              url: ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`,
                              alt: seo?.ogImageAlt?.trim() || ogTitle,
                          },
                      ],
                  }
                : {}),
        },
        twitter: {
            card: ogImage ? "summary_large_image" : "summary",
            title: ogTitle,
            description: ogDescription,
            ...(ogImage ? { images: [ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`] } : {}),
        },
    };
}

export function buildOrganizationJsonLd(settings: SiteSettingsData) {
    const siteUrl = getSiteUrl();
    const sameAs = [
        settings.facebookUrl,
        settings.instagramUrl,
        settings.linkedinUrl,
        settings.twitterUrl,
        settings.youtubeUrl,
    ].filter((u): u is string => Boolean(u && u.trim().startsWith("http")));

    const logoPath = settings.logoHeaderUrl || "/images/logos/logo-header.png";
    const logoUrl = logoPath.startsWith("http") ? logoPath : `${siteUrl}${logoPath}`;

    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: settings.businessName || "Digiadexa",
        url: siteUrl,
        logo: logoUrl,
        ...(settings.email ? { email: settings.email } : {}),
        ...(settings.serviceArea ? { areaServed: settings.serviceArea } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
    };
}

export function buildLocalBusinessJsonLd(settings: SiteSettingsData) {
    const readiness = getLocalBusinessReadiness(settings);
    if (!readiness.ready) return null;

    const siteUrl = getSiteUrl();
    const logoPath = settings.logoHeaderUrl || "/images/logos/logo-header.png";
    const logoUrl = logoPath.startsWith("http") ? logoPath : `${siteUrl}${logoPath}`;

    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: settings.businessName,
        url: siteUrl,
        image: logoUrl,
        telephone: settings.phone,
        email: settings.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: settings.businessAddress,
        },
        openingHours: settings.openingHours,
        ...(settings.serviceArea ? { areaServed: settings.serviceArea } : {}),
    };
}

export function buildWebSiteJsonLd(settings: SiteSettingsData) {
    const siteUrl = getSiteUrl();
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: settings.businessName || "Digiadexa",
        url: siteUrl,
    };
}

export function buildBreadcrumbJsonLd(items: { label: string; href?: string }[]) {
    const siteUrl = getSiteUrl();
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.label,
            ...(item.href
                ? {
                      item: item.href.startsWith("http")
                          ? item.href
                          : `${siteUrl}${item.href.startsWith("/") ? "" : "/"}${item.href}`,
                  }
                : {}),
        })),
    };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
    if (!faqs || faqs.length === 0) return null;
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };
}

export function buildServiceJsonLd(params: {
    name: string;
    description: string;
    path: string;
    serviceType?: string;
    businessName?: string;
}) {
    const siteUrl = getSiteUrl();
    const url = params.path.startsWith("http")
        ? params.path
        : `${siteUrl}${params.path.startsWith("/") ? "" : "/"}${params.path}`;
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: params.name,
        description: params.description,
        url,
        ...(params.serviceType ? { serviceType: params.serviceType } : {}),
        provider: {
            "@type": "Organization",
            name: params.businessName || "Digiadexa",
            url: siteUrl,
        },
    };
}
