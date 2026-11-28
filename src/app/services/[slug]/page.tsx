import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getPublishedRedirectTarget } from "@/lib/redirects";
import { parseFaqs } from "@/lib/sanitize";
import { buildFaqJsonLd, buildPageMetadata, getSiteSettings, getSiteUrl } from "@/lib/seo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import ServiceFaqSection from "@/components/services/ServiceFaqSection";
import styles from "@/components/services/servicePage.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const svc = await prisma.service.findFirst({
        where: { slug: params.slug, status: "published" },
    });
    if (!svc) return { title: "Service Not Found | Digiadexa" };

    return buildPageMetadata(svc, {
        title: `${svc.name} | Digiadexa`,
        description: svc.shortDescription || svc.heroDescription || `${svc.name} services from Digiadexa.`,
        path: `/services/${svc.slug}`,
        image: svc.image,
    });
}

export default async function DynamicServicePage({ params }: { params: { slug: string } }) {
    const svc = await prisma.service.findFirst({
        where: { slug: params.slug, status: "published" },
    });
    if (!svc) {
        const redirectSlug = await getPublishedRedirectTarget("service", params.slug);
        if (redirectSlug) permanentRedirect(`/services/${redirectSlug}`);
        notFound();
    }

    const settings = await getSiteSettings();
    const siteUrl = getSiteUrl();
    const pageUrl = `${siteUrl}/services/${svc.slug}`;
    const faqs = parseFaqs(svc.faqs);

    let sections: { heading: string; body: string }[] = [];
    try {
        const parsed = svc.sections ? JSON.parse(svc.sections) : [];
        if (Array.isArray(parsed)) sections = parsed;
    } catch {
        sections = [];
    }

    const serviceJsonLd = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: svc.name,
        description: svc.shortDescription || svc.heroDescription || svc.name,
        url: pageUrl,
        provider: {
            "@type": "Organization",
            name: settings.businessName || "Digiadexa",
            url: siteUrl,
        },
        serviceType: svc.category,
    };

    const webPageJsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: svc.seoTitle || svc.name,
        url: pageUrl,
        description: svc.metaDescription || svc.shortDescription || svc.heroDescription || svc.name,
    };

    const faqJsonLd = buildFaqJsonLd(faqs);

    return (
        <main className={styles.servicePage}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />
            {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}

            <section className={styles.heroSection}>
                <div className="container">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Services", href: "/#service" },
                            { label: svc.name },
                        ]}
                    />

                    <div className="row align-items-center g-4 g-lg-5">
                        <div className={svc.image ? "col-lg-6" : "col-lg-9"}>
                            <div className={styles.heroIntro}>
                                <span className={styles.eyebrow}>
                                    <i className={svc.eyebrowIcon || svc.icon || "ri-stack-line"} aria-hidden="true" />
                                    {svc.eyebrow || svc.category}
                                </span>
                                <h1 className={styles.heroTitle}>
                                    {svc.heroHeading || svc.name}{" "}
                                    {svc.heroHighlight && (
                                        <span className={styles.heroHighlight}>{svc.heroHighlight}</span>
                                    )}
                                </h1>
                                {(svc.heroDescription || svc.shortDescription) && (
                                    <p className={styles.heroDescription}>
                                        {svc.heroDescription || svc.shortDescription}
                                    </p>
                                )}
                                <div className={styles.heroActions}>
                                    <Link href={svc.ctaLink || "#service-enquiry"} className="theme-btn">
                                        {svc.ctaLabel || "Start Your Project"}
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {svc.image && (
                            <div className="col-lg-6">
                                <img
                                    src={svc.image}
                                    alt={svc.imageAlt || svc.name}
                                    style={{ width: "100%", borderRadius: 18, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {sections.map((sec, idx) => (
                <section key={idx} className={styles.sectionBlock}>
                    <div className="container">
                        {sec.heading && (
                            <div className={styles.sectionHeader}>
                                <h2 className={styles.sectionTitle}>{sec.heading}</h2>
                            </div>
                        )}
                        <div
                            className={styles.featureCard}
                            style={{ maxWidth: 960, margin: "0 auto", lineHeight: 1.75 }}
                            dangerouslySetInnerHTML={{ __html: sec.body }}
                        />
                    </div>
                </section>
            ))}

            <ServiceEnquiryForm
                config={{
                    sectionId: "service-enquiry",
                    heading: `Discuss ${svc.name} with Digiadexa`,
                    description: "Share your goals and requirements and our team will follow up with a practical plan.",
                    points: [
                        { icon: "ri-time-line", title: "Quick Response", subtitle: "We reply within one business day" },
                        { icon: "ri-shield-check-line", title: "No Obligation", subtitle: "Free initial consultation" },
                    ],
                    defaultService: svc.name,
                    serviceOptions: [svc.name, "SEO Services", "Website Development", "Other"],
                    messagePlaceholder: `Tell us about your ${svc.name.toLowerCase()} requirements...`,
                    successMessage: "Thank you! We've received your enquiry and will follow up shortly.",
                }}
            />

            {faqs.length > 0 && (
                <ServiceFaqSection
                    config={{
                        sectionId: "service-faqs",
                        accordionId: "dynamic-service-faqs",
                        title: `${svc.name} FAQs`,
                        subtitle: "Answers to common questions about this service.",
                        ctaTitle: "Still have questions?",
                        enquiryHref: "#service-enquiry",
                        faqs: faqs.map((f, idx) => ({ id: `dyn-faq-${idx}`, question: f.question, ans: f.answer })),
                    }}
                />
            )}
        </main>
    );
}
