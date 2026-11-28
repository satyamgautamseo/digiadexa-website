import type { Metadata } from "next";
import Link from "next/link";
import Partners from "@/components/sections/partners";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
    aiSeoProcessData,
    aiSeoServicesIncludedData,
    whyAiSeoMattersData,
    whyChooseDigiadexaAiSeoData
} from "@/utils/aiSeoPageData";
import AiSeoEnquiryForm from "./AiSeoEnquiryForm";
import AiSeoFaqSection from "./AiSeoFaqSection";
import AiSeoHeroVisual from "./AiSeoHeroVisual";
import styles from "./ai-seo.module.css";
import { getPageContent, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const pageSeo = await getPageContent("services-ai-seo");
    return buildPageMetadata(pageSeo, {
        title: "AI SEO Services | Digiadexa — Visibility Across Traditional & AI-Assisted Search",
        description:
            "Improve your search presence across traditional and AI-assisted discovery with Digiadexa's AI SEO services. Entity optimization, structured data, content clarity, and transparent reporting.",
        path: "/services/ai-seo",
    });
}

const AiSeoServicesPage = () => {
    const serviceJsonLd = buildServiceJsonLd({
        name: "AI SEO Services",
        description:
            "Entity optimization, structured data, content clarity, and search visibility across traditional and AI-assisted discovery by Digiadexa.",
        path: "/services/ai-seo",
        serviceType: "AI Search Engine Optimization",
    });

    return (
        <main className={styles.aiSeoPage}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
            />
            {/* 1. Hero */}
            <section className={styles.heroSection}>
                <div className="container">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Services", href: "/#service" },
                            { label: "AI SEO Services" },
                        ]}
                    />
                    <div className="row align-items-center g-4 g-lg-5">
                        <div className="col-lg-6">
                            <div className={styles.heroIntro}>
                                <span className={styles.eyebrow}>
                                    <i className="ri-sparkling-line" aria-hidden="true" />
                                    AI SEO SERVICES
                                </span>
                                <h1 className={styles.heroTitle}>
                                    Improve visibility across{" "}
                                    <span className={styles.heroHighlight}>traditional &amp; AI-assisted</span> search
                                </h1>
                                <p className={styles.heroDescription}>
                                    Digiadexa helps businesses get discovered by both search engines and AI-powered tools through clear entity information, structured data, helpful content, and clean technical foundations.
                                </p>
                                <div className={styles.heroActions}>
                                    <a href="#ai-seo-enquiry" className="theme-btn">
                                        Book a Discovery Call
                                    </a>
                                    <a href="#ai-seo-services-included" className="theme-btn differenct-color">
                                        Explore AI SEO Services
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <AiSeoHeroVisual />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Client-Logo Strip */}
            <Partners />

            {/* 3. Why AI SEO Matters */}
            <section id="why-ai-seo-matters" className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Why AI SEO Matters
                        </span>
                        <h2 className={styles.sectionTitle}>Search is evolving—your visibility strategy should too</h2>
                        <p className={styles.sectionSubtitle}>
                            AI-assisted tools are changing how people discover brands and services. Good AI SEO builds on strong traditional foundations and adds the clarity machines need to represent you accurately.
                        </p>
                    </div>
                    <div className={styles.whyMattersGrid}>
                        {whyAiSeoMattersData.map(({ id, title, icon, description }) => (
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

            {/* 4. What Our AI SEO Service Includes */}
            <section id="ai-seo-services-included" className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            What&apos;s Included
                        </span>
                        <h2 className={styles.sectionTitle}>What our AI SEO service includes</h2>
                        <p className={styles.sectionSubtitle}>
                            Focused deliverables covering technical foundations, entity clarity, structured data, and content that works across traditional and AI-powered discovery.
                        </p>
                    </div>
                    <div className={styles.servicesGrid}>
                        {aiSeoServicesIncludedData.map(({ id, title, icon, description }) => (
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

            {/* 5. Why Choose Digiadexa for AI SEO */}
            <section id="why-digiadexa-ai-seo" className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Why Digiadexa
                        </span>
                        <h2 className={styles.sectionTitle}>Why choose Digiadexa for AI SEO</h2>
                        <p className={styles.sectionSubtitle}>
                            Disciplined execution, honest communication, and reporting tied to real business outcomes. Looking for traditional SEO?{" "}
                            <Link href="/services/seo">Explore our core SEO services</Link>.
                        </p>
                    </div>
                    <div className={styles.servicesGrid}>
                        {whyChooseDigiadexaAiSeoData.map(({ id, title, icon, description }) => (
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

            {/* 6. Our AI SEO Process */}
            <section id="ai-seo-process" className={`working-process-area ${styles.sectionBlock}`}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Our Process
                        </span>
                        <h2 className={styles.sectionTitle}>How we build your AI search presence</h2>
                        <p className={styles.sectionSubtitle}>
                            A repeatable five-stage workflow from initial discovery to ongoing measurement.
                        </p>
                    </div>
                    <div className={styles.processGrid}>
                        {aiSeoProcessData.map(({ id, step, title, icon, description }) => (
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
            <AiSeoEnquiryForm />

            {/* 8. FAQ */}
            <AiSeoFaqSection />
        </main>
    );
};

export default AiSeoServicesPage;
