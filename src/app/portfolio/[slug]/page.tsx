import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioConceptDemos } from "@/utils/portfolioData";
import styles from "@/components/pages/innerPages.module.css";

interface PortfolioDetailProps {
    params: { slug: string };
}

export function generateStaticParams() {
    return portfolioConceptDemos.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: PortfolioDetailProps): Metadata {
    const item = portfolioConceptDemos.find((demo) => demo.slug === params.slug);
    if (!item) {
        return { title: "Concept Demo Not Found | Digiadexa" };
    }
    return {
        title: `${item.title} (${item.badge}) | Digiadexa Portfolio`,
        description: item.summary,
        alternates: {
            canonical: `/portfolio/${item.slug}`,
        },
        openGraph: {
            title: `${item.title} | Digiadexa`,
            description: item.summary,
            url: `/portfolio/${item.slug}`,
            type: "article",
        },
    };
}

const PortfolioDetailPage = ({ params }: PortfolioDetailProps) => {
    const item = portfolioConceptDemos.find((demo) => demo.slug === params.slug);

    if (!item) {
        notFound();
    }

    return (
        <main className={styles.innerPage}>
            <section className={styles.heroSection}>
                <div className="container">
                    <div className={styles.heroCenter}>
                        <span className={styles.eyebrow}>
                            <i className={item.icon} aria-hidden="true" />
                            {item.badge} · {item.category}
                        </span>
                        <h1 className={styles.heroTitle}>{item.title}</h1>
                        <p className={styles.heroDescription}>{item.overview}</p>
                        <div className={styles.heroActions}>
                            <Link href="/contact" className="theme-btn">
                                Discuss a Similar Project
                            </Link>
                            <Link href={item.serviceHref} className="theme-btn differenct-color">
                                Explore {item.serviceLabel}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.gridTwo}>
                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-stack-line" aria-hidden="true" />
                            </div>
                            <h3>Core Deliverables</h3>
                            <div className={styles.deliverablesRow}>
                                {item.deliverables.map((del) => (
                                    <span key={del} className={styles.deliverableTag}>
                                        {del}
                                    </span>
                                ))}
                            </div>
                            <p>
                                Note: This is a concept blueprint demonstrating Digiadexa&apos;s project structure and approach, not a client case study.
                            </p>
                        </div>

                        <div className={styles.cardBox}>
                            <div className={styles.cardIconBox}>
                                <i className="ri-list-check-3" aria-hidden="true" />
                            </div>
                            <h3>Architecture &amp; Scope</h3>
                            <ul style={{ paddingLeft: "18px", marginBottom: 0, color: "var(--subtitle-color)" }}>
                                {item.architecturePoints.map((point, idx) => (
                                    <li key={idx} style={{ marginBottom: "8px", lineHeight: "24px" }}>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.sectionBlock}>
                <div className="container">
                    <div className={styles.ctaBanner}>
                        <h2>Want to explore more concept demos?</h2>
                        <p>Return to the portfolio overview or reach out directly to discuss your requirements.</p>
                        <div className={styles.heroActions}>
                            <Link href="/portfolio" className="theme-btn">
                                Back to Portfolio
                            </Link>
                            <Link href="/contact" className="theme-btn differenct-color">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PortfolioDetailPage;
