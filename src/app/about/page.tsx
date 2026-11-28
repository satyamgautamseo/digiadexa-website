import type { Metadata } from "next";
import Link from "next/link";
import Partners from "@/components/sections/partners";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "@/components/pages/innerPages.module.css";

export const metadata: Metadata = {
    title: "About Us | Digiadexa — Digital Marketing & Software Engineering",
    description:
        "Learn how Digiadexa helps businesses grow through practical search marketing, paid acquisition, websites, custom software, and mobile app development.",
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "About Us | Digiadexa",
        description:
            "Digiadexa pairs search and performance marketing with clean web, software, and mobile app engineering.",
        url: "/about",
        type: "website",
    },
};

const valuesData = [
    {
        id: 1,
        icon: "ri-compass-3-line",
        title: "Clarity Over Hype",
        description:
            "We explain what we are building, why it matters, and what is realistic—without inflated promises or vanity metrics."
    },
    {
        id: 2,
        icon: "ri-tools-line",
        title: "Practical Execution",
        description:
            "Strategy only matters when it ships. Our marketing and engineering work is structured around clear deliverables and steady progress."
    },
    {
        id: 3,
        icon: "ri-chat-check-line",
        title: "Transparent Communication",
        description:
            "You always know what is prioritized next, what changed this month, and how your channels or products are performing."
    },
    {
        id: 4,
        icon: "ri-shield-check-line",
        title: "Built for Long-Term Ownership",
        description:
            "Whether it is your ad accounts, website, or custom codebase, we build clean systems designed for your business to own."
    }
];

const marketingCapabilities = [
    { label: "SEO Services", href: "/services/seo" },
    { label: "AI SEO", href: "/services/ai-seo" },
    { label: "Local SEO", href: "/services/local-seo" },
    { label: "Performance Marketing", href: "/services/performance-marketing" },
    { label: "Social Media Marketing", href: "/services/social-media-marketing" },
];

const engineeringCapabilities = [
    { label: "Website Development", href: "/services/website-development" },
    { label: "Software Development", href: "/services/software-development" },
    { label: "App Development", href: "/services/app-development" },
];

const AboutPage = () => {
    return (
        <main className={styles.innerPage}>
            {/* AboutPage JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "AboutPage",
                        name: "About Digiadexa",
                        description:
                            "Learn how Digiadexa helps businesses grow through practical search marketing, paid acquisition, websites, custom software, and mobile app development.",
                        url: "/about",
                    }),
                }}
            />
            {/* 1. Hero */}
            <section className={styles.heroSection}>
                <div className="container">
                    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
                    <div className={styles.heroCenter}>
                        <span className={styles.eyebrow}>
                            <i className="ri-building-2-line" aria-hidden="true" />
                            ABOUT DIGIADEXA
                        </span>
                        <h1 className={styles.heroTitle}>
                            Practical digital marketing &amp;{" "}
                            <span className={styles.heroHighlight}>clean engineering</span> under one roof
                        </h1>
                        <p className={styles.heroDescription}>
                            Digiadexa is a digital marketing and software development agency helping businesses strengthen their online visibility, attract qualified enquiries, and build dependable websites, portals, and mobile apps.
                        </p>
                        <div className={styles.heroActions}>
                            <Link href="/contact" className="theme-btn">
                                Book a Discovery Call
                            </Link>
                            <Link href="/portfolio" className="theme-btn differenct-color">
                                View Concept Demos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Approved Client Logos */}
            <Partners />

            {/* 3. Approach & Values */}
            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Our Approach
                        </span>
                        <h2 className={styles.sectionTitle}>How we work with growing businesses</h2>
                        <p className={styles.sectionSubtitle}>
                            Most businesses lose momentum when marketing and development sit in separate silos. We connect both sides around clear business goals.
                        </p>
                    </div>
                    <div className={styles.gridTwo}>
                        {valuesData.map(({ id, icon, title, description }) => (
                            <article key={id} className={styles.cardBox}>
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

            {/* 4. Marketing & Software Capabilities */}
            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>
                            <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            Capabilities
                        </span>
                        <h2 className={styles.sectionTitle}>Marketing &amp; software capabilities</h2>
                        <p className={styles.sectionSubtitle}>
                            Explore our dedicated service pages to see deliverables, workflows, and FAQs for each discipline.
                        </p>
                    </div>
                    <div className={styles.gridTwo}>
                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-line-chart-line" aria-hidden="true" />
                            </div>
                            <h3>Digital Marketing &amp; Search</h3>
                            <p>
                                Search visibility, AI-assisted discovery, local listings, paid media campaigns, and social content systems built for measurable enquiries.
                            </p>
                            <div className={styles.capabilityList}>
                                {marketingCapabilities.map((item) => (
                                    <Link key={item.href} href={item.href} className={styles.capabilityLink}>
                                        <span>{item.label}</span>
                                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-code-s-slash-line" aria-hidden="true" />
                            </div>
                            <h3>Websites, Software &amp; Mobile Apps</h3>
                            <p>
                                Conversion-ready business websites, custom internal portals, API integrations, and iOS/Android mobile applications built for maintainability.
                            </p>
                            <div className={styles.capabilityList}>
                                {engineeringCapabilities.map((item) => (
                                    <Link key={item.href} href={item.href} className={styles.capabilityLink}>
                                        <span>{item.label}</span>
                                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. CTA */}
            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.ctaBanner}>
                        <h2>Ready to discuss your next project?</h2>
                        <p>
                            Tell us what you are looking to improve—whether it is organic search, paid acquisition, a new website, or custom software.
                        </p>
                        <Link href="/contact" className="theme-btn">
                            Contact Digiadexa <i className="ri-arrow-right-up-line" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
