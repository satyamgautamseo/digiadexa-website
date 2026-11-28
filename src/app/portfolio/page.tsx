import type { Metadata } from "next";
import Link from "next/link";
import PortfolioGrid from "./PortfolioGrid";
import styles from "@/components/pages/innerPages.module.css";

export const metadata: Metadata = {
    title: "Portfolio & Concept Demos | Digiadexa — Marketing, Web & Software Blueprints",
    description:
        "Explore Digiadexa's concept demos across SEO, AI SEO, Local SEO, performance marketing, social media, website development, software portals, and mobile apps.",
    alternates: {
        canonical: "/portfolio",
    },
    openGraph: {
        title: "Portfolio & Concept Demos | Digiadexa",
        description:
            "Interactive concept blueprints showing how Digiadexa structures search, paid media, websites, software, and mobile apps.",
        url: "/portfolio",
        type: "website",
    },
};

const PortfolioPage = () => {
    return (
        <main className={styles.innerPage}>
            {/* 1. Hero */}
            <section className={styles.heroSection}>
                <div className="container">
                    <div className={styles.heroCenter}>
                        <span className={styles.eyebrow}>
                            <i className="ri-folder-open-line" aria-hidden="true" />
                            PORTFOLIO &amp; CONCEPT DEMOS
                        </span>
                        <h1 className={styles.heroTitle}>
                            Concept blueprints across{" "}
                            <span className={styles.heroHighlight}>marketing &amp; software</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            Browse clearly labelled concept demos illustrating how Digiadexa structures SEO, paid acquisition, websites, portals, and mobile apps. Approved client case studies will be added here as they are published.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. Filterable Concept Grid */}
            <section className={styles.sectionBlock} style={{ paddingTop: "16px" }}>
                <div className="container">
                    <PortfolioGrid />
                </div>
            </section>

            {/* 3. CTA */}
            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.ctaBanner}>
                        <h2>Have a project you want to plan?</h2>
                        <p>
                            Share your goals and we&apos;ll walk through a tailored approach for your business—whether it&apos;s search growth, a new website, or custom software.
                        </p>
                        <Link href="/contact" className="theme-btn">
                            Discuss Your Project <i className="ri-arrow-right-up-line" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PortfolioPage;
