import type { ReactNode } from "react";
import Link from "next/link";
import Partners from "@/components/sections/partners";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { buildServiceJsonLd } from "@/lib/seo";
import ServiceEnquiryForm, { ServiceEnquiryConfig } from "./ServiceEnquiryForm";
import ServiceFaqSection, { ServiceFaqConfig } from "./ServiceFaqSection";
import styles from "./servicePage.module.css";

export interface ServiceFeatureItem {
    id: number;
    title: string;
    icon: string;
    description: string;
}

export interface ServiceProcessStep {
    id: number;
    step: string;
    title: string;
    icon: string;
    description: string;
}

export interface ServicePageConfig {
    eyebrow: string;
    eyebrowIcon: string;
    heroTitlePrefix: string;
    heroTitleHighlight: string;
    heroTitleSuffix?: string;
    heroDescription: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    whySectionId: string;
    whyBadge: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: ServiceFeatureItem[];
    includesSectionId: string;
    includesTitle: string;
    includesSubtitle: string;
    includesItems: ServiceFeatureItem[];
    whyChooseSectionId: string;
    whyChooseTitle: string;
    whyChooseSubtitle: string;
    relatedLinkText: string;
    relatedLinkHref: string;
    whyChooseItems: ServiceFeatureItem[];
    processSectionId: string;
    processTitle: string;
    processSubtitle: string;
    processSteps: ServiceProcessStep[];
    enquiry: ServiceEnquiryConfig;
    faq: ServiceFaqConfig;
    /** Used to build Service JSON-LD. Provide the absolute canonical URL e.g. https://digiadexa.com/services/local-seo */
    serviceUrl?: string;
    /** Short description used in Service JSON-LD */
    serviceDescription?: string;
}

interface ServicePageTemplateProps {
    config: ServicePageConfig;
    heroVisual: ReactNode;
    servicePath?: string;
}

const ServicePageTemplate = ({ config, heroVisual, servicePath }: ServicePageTemplateProps) => {
    const resolvedPath = servicePath || config.serviceUrl;
    const serviceJsonLd = resolvedPath
        ? buildServiceJsonLd({
              name: config.enquiry.defaultService || config.eyebrow,
              description: config.serviceDescription || config.heroDescription,
              path: resolvedPath,
          })
        : null;

    return (
        <main className={styles.servicePage}>
            {/* Service JSON-LD */}
            {serviceJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
                />
            )}
            <section className={styles.heroSection}>
                <div className="container">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Services", href: "/#service" },
                            { label: config.enquiry.defaultService || config.eyebrow },
                        ]}
                    />
                    <div className="row align-items-center g-4 g-lg-5">
                        <div className="col-lg-6">
                            <div className={styles.heroIntro}>
                                <span className={styles.eyebrow}>
                                    <i className={config.eyebrowIcon} aria-hidden="true" />
                                    {config.eyebrow}
                                </span>
                                <h1 className={styles.heroTitle}>
                                    {config.heroTitlePrefix}{" "}
                                    <span className={styles.heroHighlight}>{config.heroTitleHighlight}</span>
                                    {config.heroTitleSuffix ? ` ${config.heroTitleSuffix}` : ""}
                                </h1>
                                <p className={styles.heroDescription}>{config.heroDescription}</p>
                                <div className={styles.heroActions}>
                                    <a href={`#${config.enquiry.sectionId}`} className="theme-btn">
                                        {config.primaryCtaText}
                                    </a>
                                    <a href={`#${config.includesSectionId}`} className="theme-btn differenct-color">
                                        {config.secondaryCtaText}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">{heroVisual}</div>
                    </div>
                </div>
            </section>

            {/* 2. Client-Logo Strip (Reusing approved client logos) */}
            <Partners />

            {/* 3. Why This Service Matters */}
            <section id={config.whySectionId} className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            {config.whyBadge}
                        </span>
                        <h2 className={styles.sectionTitle}>{config.whyTitle}</h2>
                        <p className={styles.sectionSubtitle}>{config.whySubtitle}</p>
                    </div>
                    <div className={styles.whyMattersGrid}>
                        {config.whyItems.map(({ id, title, icon, description }) => (
                            <article key={id} className={styles.featureCard}>
                                <div className={styles.cardIconBox}>
                                    <i className={icon} aria-hidden="true" />
                                </div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. What Digiadexa Provides */}
            <section id={config.includesSectionId} className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            What&apos;s Included
                        </span>
                        <h2 className={styles.sectionTitle}>{config.includesTitle}</h2>
                        <p className={styles.sectionSubtitle}>{config.includesSubtitle}</p>
                    </div>
                    <div className={styles.servicesGrid}>
                        {config.includesItems.map(({ id, title, icon, description }) => (
                            <article key={id} className={styles.featureCard}>
                                <div className={styles.cardIconBox}>
                                    <i className={icon} aria-hidden="true" />
                                </div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Why Choose Digiadexa */}
            <section id={config.whyChooseSectionId} className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Why Digiadexa
                        </span>
                        <h2 className={styles.sectionTitle}>{config.whyChooseTitle}</h2>
                        <p className={styles.sectionSubtitle}>
                            {config.whyChooseSubtitle}{" "}
                            <Link href={config.relatedLinkHref}>{config.relatedLinkText}</Link>.
                        </p>
                    </div>
                    <div className={styles.servicesGrid}>
                        {config.whyChooseItems.map(({ id, title, icon, description }) => (
                            <article key={id} className={styles.featureCard}>
                                <div className={styles.cardIconBox}>
                                    <i className={icon} aria-hidden="true" />
                                </div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Our Process */}
            <section id={config.processSectionId} className={`working-process-area ${styles.sectionBlock}`}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Our Process
                        </span>
                        <h2 className={styles.sectionTitle}>{config.processTitle}</h2>
                        <p className={styles.sectionSubtitle}>{config.processSubtitle}</p>
                    </div>
                    <div className={styles.processGrid}>
                        {config.processSteps.map(({ id, step, title, icon, description }) => (
                            <div key={id} className={styles.processStepCard}>
                                <div className={styles.processIconWrap}>
                                    <div className={styles.processIconCircle}>
                                        <i className={icon} aria-hidden="true" />
                                    </div>
                                    <span className={styles.processNumber}>{step}</span>
                                </div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. CTA with Enquiry Form */}
            <ServiceEnquiryForm config={config.enquiry} />

            {/* 8. FAQ */}
            <ServiceFaqSection config={config.faq} />
        </main>
    );
};

export default ServicePageTemplate;
