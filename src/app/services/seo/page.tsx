import type { Metadata } from "next";
import Link from "next/link";
import Partners from "@/components/sections/partners";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
    relatedSeoServicesData,
    seoProcessData,
    seoServicesIncludedData,
    whyChooseDigiadexaSeoData,
    whySeoMattersData
} from "@/utils/seoPageData";
import SeoEnquiryForm from "./SeoEnquiryForm";
import SeoFaqSection from "./SeoFaqSection";
import SeoHeroVisual from "./SeoHeroVisual";
import styles from "./seo.module.css";
import { getPageContent, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const pageSeo = await getPageContent("services-seo");
    return buildPageMetadata(pageSeo, {
        title: "SEO Services | Digiadexa — Search Strategy, Technical & Content SEO",
        description:
            "Build stronger search visibility with Digiadexa's SEO services. Technical SEO, keyword and topic research, on-page optimization, content strategy, authority building, and transparent reporting.",
        path: "/services/seo",
    });
}

const SeoServicesPage = () => {
    const serviceJsonLd = buildServiceJsonLd({
        name: "SEO Services",
        description:
            "Search strategy, technical SEO, keyword and topic research, on-page optimization, content strategy, authority building, and transparent monthly reporting by Digiadexa.",
        path: "/services/seo",
        serviceType: "Search Engine Optimization",
    });

    return (
        <main className={styles.seoPage}>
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
                            { label: "SEO Services" },
                        ]}
                    />
                    <div className="row align-items-center g-4 g-lg-5">
                        <div className="col-lg-6">
                            <div className={styles.heroIntro}>
                                <span className={styles.eyebrow}>
                                    <i className="ri-search-eye-line" aria-hidden="true" />
                                    SEO SERVICES
                                </span>
                                <h1 className={styles.heroTitle}>
                                    Build stronger search visibility with{" "}
                                    <span className={styles.heroHighlight}>smarter SEO</span>
                                </h1>
                                <p className={styles.heroDescription}>
                                    Digiadexa helps businesses earn consistent organic traffic by pairing clean technical foundations with search-intent research, structured content, and transparent monthly reporting.
                                </p>
                                <div className={styles.heroActions}>
                                    <a href="#seo-enquiry" className="theme-btn">
                                        Book a Discovery Call
                                    </a>
                                    <a href="#seo-services-included" className="theme-btn differenct-color">
                                        Explore Our SEO Services
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <SeoHeroVisual />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Client-Logo Strip (Reusing approved client logos) */}
            <Partners />

            {/* 3. Why SEO Matters */}
            <section id="why-seo-matters" className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Why SEO Matters
                        </span>
                        <h2 className={styles.sectionTitle}>Practical growth that compounds over time</h2>
                        <p className={styles.sectionSubtitle}>
                            Search is where buyers go when they already have a problem to solve. Good SEO makes sure your business is easy to find, crawl, and trust.
                        </p>
                    </div>
                    <div className={styles.whyMattersGrid}>
                        {whySeoMattersData.map(({ id, title, icon, description }) => (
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

            {/* 4. What Our SEO Service Includes */}
            <section id="seo-services-included" className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            What&apos;s Included
                        </span>
                        <h2 className={styles.sectionTitle}>What our SEO service includes</h2>
                        <p className={styles.sectionSubtitle}>
                            Focused deliverables covering the technical, editorial, and off-page foundations your site needs to compete.
                        </p>
                    </div>
                    <div className={styles.servicesGrid}>
                        {seoServicesIncludedData.map(({ id, title, icon, description }) => (
                            <article key={id} className={styles.featureCard}>
                                <div className={styles.cardIconBox}>
                                    <i className={icon} aria-hidden="true" />
                                </div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>

                    <div className={styles.relatedWrapper}>
                        <div className={styles.relatedHeader}>
                            <h3>Related Search Services</h3>
                            <span>Available alongside core SEO or as focused programs</span>
                        </div>
                        <div className={styles.relatedGrid}>
                            {relatedSeoServicesData.map(({ id, title, tag, icon, description }) => (
                                <div key={id} className={styles.relatedCard}>
                                    <span className={styles.relatedTag}>{tag}</span>
                                    <h4>
                                        <i className={icon} aria-hidden="true" />
                                        {title}
                                    </h4>
                                    <p>{description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Why Choose Digiadexa for SEO */}
            <section id="why-digiadexa-seo" className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Why Digiadexa
                        </span>
                        <h2 className={styles.sectionTitle}>Why choose Digiadexa for SEO</h2>
                        <p className={styles.sectionSubtitle}>
                            Disciplined execution, straightforward communication, and reporting tied to real business goals. Need a broader digital program?{" "}
                            <Link href="/#service">Explore all Digiadexa services</Link>.
                        </p>
                    </div>
                    <div className={styles.servicesGrid}>
                        {whyChooseDigiadexaSeoData.map(({ id, title, icon, description }) => (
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

            {/* 6. Our SEO Process */}
            <section id="seo-process" className={`working-process-area ${styles.sectionBlock}`}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Our SEO Process
                        </span>
                        <h2 className={styles.sectionTitle}>How we take your site forward</h2>
                        <p className={styles.sectionSubtitle}>
                            A repeatable five-stage workflow from initial discovery to ongoing measurement.
                        </p>
                    </div>
                    <div className={styles.processGrid}>
                        {seoProcessData.map(({ id, step, title, icon, description }) => (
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
            <SeoEnquiryForm />

            {/* 8. FAQ */}
            <SeoFaqSection />
        </main>
    );
};

export default SeoServicesPage;
