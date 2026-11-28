import type { Metadata } from "next";
import Link from "next/link";
import { DIGIADEXA_CONTACT_CONFIG } from "@/utils/contactConfig";
import ContactPageForm from "./ContactPageForm";
import styles from "@/components/pages/innerPages.module.css";

export const metadata: Metadata = {
    title: "Contact Us | Digiadexa — Book a Discovery Call or Send an Enquiry",
    description:
        "Get in touch with Digiadexa to discuss SEO, AI SEO, performance marketing, social media, website development, custom software, or mobile app projects.",
    alternates: {
        canonical: "/contact",
    },
    openGraph: {
        title: "Contact Us | Digiadexa",
        description:
            "Reach out to Digiadexa for a discovery call or project enquiry.",
        url: "/contact",
        type: "website",
    },
};

const ContactPage = () => {
    const hasMapEmbed = Boolean(DIGIADEXA_CONTACT_CONFIG.mapEmbedUrl.trim());

    return (
        <main className={styles.innerPage}>
            {/* 1. Hero */}
            <section className={styles.heroSection}>
                <div className="container">
                    <div className={styles.heroCenter}>
                        <span className={styles.eyebrow}>
                            <i className="ri-chat-3-line" aria-hidden="true" />
                            CONTACT US
                        </span>
                        <h1 className={styles.heroTitle}>
                            Let&apos;s plan your next{" "}
                            <span className={styles.heroHighlight}>digital project</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            Whether you need stronger organic search visibility, paid campaign management, a new website, or custom software, send us a note and we&apos;ll follow up promptly.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. Contact Options */}
            <section className={styles.sectionBlock} style={{ paddingTop: "12px" }}>
                <div className="container">
                    <div className={styles.contactOptionsGrid}>
                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-mail-line" aria-hidden="true" />
                            </div>
                            <h3>Email Us</h3>
                            <p>
                                Write directly to{" "}
                                <a href={`mailto:${DIGIADEXA_CONTACT_CONFIG.email}`} style={{ color: "var(--primary-color)", fontWeight: 600 }}>
                                    {DIGIADEXA_CONTACT_CONFIG.email}
                                </a>{" "}
                                for proposals or questions.
                            </p>
                        </div>

                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-calendar-check-line" aria-hidden="true" />
                            </div>
                            <h3>Discovery Call</h3>
                            <p>
                                Submit the enquiry form below and we&apos;ll coordinate a focused call to review your goals and scope.
                            </p>
                        </div>

                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-stack-line" aria-hidden="true" />
                            </div>
                            <h3>Explore Services</h3>
                            <p>
                                Review our deliverables and FAQs first on our{" "}
                                <Link href="/services/seo" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
                                    SEO
                                </Link>
                                ,{" "}
                                <Link href="/services/website-development" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
                                    Web
                                </Link>
                                , and{" "}
                                <Link href="/services/software-development" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
                                    Software
                                </Link>{" "}
                                pages.
                            </p>
                        </div>
                    </div>

                    {/* 3. Enquiry Form */}
                    <ContactPageForm />
                </div>
            </section>

            {/* 4. Responsive Map Section */}
            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-map-pin-line" aria-hidden="true" />
                            Location
                        </span>
                        <h2 className={styles.sectionTitle}>Our Office Location</h2>
                        <p className={styles.sectionSubtitle}>
                            {DIGIADEXA_CONTACT_CONFIG.businessAddress
                                ? DIGIADEXA_CONTACT_CONFIG.businessAddress
                                : "Serving businesses across India and globally."}
                        </p>
                    </div>

                    <div className={styles.mapWrapper}>
                        {hasMapEmbed ? (
                            <div className={styles.mapIframeWrap}>
                                <iframe
                                    src={DIGIADEXA_CONTACT_CONFIG.mapEmbedUrl}
                                    title="Digiadexa Office Location Map"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            </div>
                        ) : (
                            <div className={styles.mapPlaceholder}>
                                <i className="ri-map-pin-2-line" aria-hidden="true" />
                                <h3>Map Embed Ready for Configuration</h3>
                                <p>
                                    No physical street address or Google Maps embed URL has been configured yet. Add your real{" "}
                                    <code>businessAddress</code> and <code>mapEmbedUrl</code> in{" "}
                                    <code>src/utils/contactConfig.ts</code> to display the interactive map here.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;
