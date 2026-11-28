import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getPublishedRedirectTarget } from "@/lib/redirects";
import { parseTags } from "@/lib/sanitize";
import { buildPageMetadata, getSiteSettings, getSiteUrl } from "@/lib/seo";
import { portfolioConceptDemos } from "@/utils/portfolioData";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "@/components/pages/innerPages.module.css";

export const dynamic = "force-dynamic";

interface PortfolioDetailProps {
    params: { slug: string };
}

export async function generateMetadata({ params }: PortfolioDetailProps): Promise<Metadata> {
    const dbProj = await prisma.portfolioProject
        .findFirst({ where: { slug: params.slug, status: "published" } })
        .catch(() => null);

    if (dbProj) {
        return buildPageMetadata(dbProj, {
            title: `${dbProj.title} | Digiadexa Portfolio`,
            description: dbProj.shortDescription || `Portfolio project: ${dbProj.title} by Digiadexa.`,
            path: `/portfolio/${dbProj.slug}`,
            ogType: "article",
            image: dbProj.coverImage,
        });
    }

    const item = portfolioConceptDemos.find((demo) => demo.slug === params.slug);
    if (!item) return { title: "Project Not Found | Digiadexa" };

    return buildPageMetadata(null, {
        title: `${item.title} (${item.badge}) | Digiadexa Portfolio`,
        description: item.summary,
        path: `/portfolio/${item.slug}`,
        ogType: "article",
    });
}

const PortfolioDetailPage = async ({ params }: PortfolioDetailProps) => {
    const dbProj = await prisma.portfolioProject
        .findFirst({ where: { slug: params.slug, status: "published" } })
        .catch(() => null);

    if (dbProj) {
        const settings = await getSiteSettings();
        const siteUrl = getSiteUrl();
        const pageUrl = `${siteUrl}/portfolio/${dbProj.slug}`;
        const tags = parseTags(dbProj.tags);

        let gallery: { url: string; alt: string; caption?: string }[] = [];
        let results: { label: string; value: string }[] = [];
        try {
            const g = dbProj.gallery ? JSON.parse(dbProj.gallery) : [];
            if (Array.isArray(g)) gallery = g;
        } catch {
            gallery = [];
        }
        try {
            const r = dbProj.results ? JSON.parse(dbProj.results) : [];
            if (Array.isArray(r)) results = r;
        } catch {
            results = [];
        }

        const creativeWorkJsonLd = {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: dbProj.title,
            description: dbProj.shortDescription || dbProj.title,
            url: pageUrl,
            ...(dbProj.coverImage ? { image: dbProj.coverImage.startsWith("http") ? dbProj.coverImage : `${siteUrl}${dbProj.coverImage}` } : {}),
            ...(dbProj.publishedAt ? { datePublished: dbProj.publishedAt.toISOString() } : {}),
            creator: {
                "@type": "Organization",
                name: settings.businessName || "Digiadexa",
                url: siteUrl,
            },
            ...(dbProj.category ? { genre: dbProj.category } : {}),
        };

        return (
            <main className={styles.innerPage}>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }} />

                <section className={styles.heroSection}>
                    <div className="container">
                        <Breadcrumbs
                            items={[
                                { label: "Home", href: "/" },
                                { label: "Portfolio", href: "/portfolio" },
                                { label: dbProj.title },
                            ]}
                        />

                        <div className={styles.heroCenter}>
                            <span className={styles.eyebrow}>
                                <i className="ri-folder-check-line" aria-hidden="true" />
                                {dbProj.category}{dbProj.industry ? ` · ${dbProj.industry}` : ""}
                            </span>
                            <h1 className={styles.heroTitle}>{dbProj.title}</h1>
                            {dbProj.shortDescription && (
                                <p className={styles.heroDescription}>{dbProj.shortDescription}</p>
                            )}
                            <div className={styles.heroActions}>
                                <Link href="/contact" className="theme-btn">
                                    Discuss a Similar Project
                                </Link>
                                {dbProj.projectUrl && (
                                    <a href={dbProj.projectUrl} target="_blank" rel="noopener noreferrer" className="theme-btn differenct-color">
                                        Visit Live Project ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.sectionBlock} style={{ paddingTop: 0 }}>
                    <div className="container">
                        {dbProj.coverImage && (
                            <div style={{ marginBottom: 28, borderRadius: 18, overflow: "hidden", border: "1px solid rgba(0,0,0,0.08)" }}>
                                <img
                                    src={dbProj.coverImage}
                                    alt={dbProj.coverImageAlt || dbProj.title}
                                    style={{ width: "100%", maxHeight: 520, objectFit: "cover", display: "block" }}
                                />
                            </div>
                        )}

                        <div className={styles.gridTwo} style={{ marginBottom: 24 }}>
                            <div className={styles.cardBox}>
                                <h3>Project Details</h3>
                                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
                                    {dbProj.clientName && <li><strong>Client:</strong> {dbProj.clientName}</li>}
                                    {dbProj.industry && <li><strong>Industry:</strong> {dbProj.industry}</li>}
                                    {dbProj.serviceType && <li><strong>Services:</strong> {dbProj.serviceType}</li>}
                                    {dbProj.completionDate && <li><strong>Completed:</strong> {dbProj.completionDate}</li>}
                                </ul>
                                {tags.length > 0 && (
                                    <div className={styles.deliverablesRow} style={{ marginTop: 14 }}>
                                        {tags.map((t) => (
                                            <span key={t} className={styles.deliverableTag}>{t}</span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {dbProj.resultsConfirmed && results.length > 0 && (
                                <div className={styles.cardBox}>
                                    <h3>Verified Outcomes</h3>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14 }}>
                                        {results.map((r, i) => (
                                            <div key={i} style={{ background: "#faf7f2", padding: 14, borderRadius: 12 }}>
                                                <div style={{ fontSize: 22, fontWeight: 800, color: "#e06a1b" }}>{r.value}</div>
                                                <div style={{ fontSize: 13, color: "#555" }}>{r.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {[
                            { title: "Overview", html: dbProj.overview },
                            { title: "Challenge", html: dbProj.challenge },
                            { title: "Strategy & Approach", html: dbProj.strategy },
                            { title: "Work Delivered", html: dbProj.workDelivered },
                            { title: "Outcome", html: dbProj.outcome },
                        ]
                            .filter((sec) => sec.html && sec.html.trim().length > 0)
                            .map((sec) => (
                                <div key={sec.title} className={styles.cardBox} style={{ marginBottom: 20 }}>
                                    <h3>{sec.title}</h3>
                                    <div dangerouslySetInnerHTML={{ __html: sec.html! }} />
                                </div>
                            ))}

                        {gallery.length > 0 && (
                            <div className={styles.cardBox} style={{ marginTop: 24 }}>
                                <h3>Project Gallery</h3>
                                <div className={styles.gridTwo}>
                                    {gallery.map((g, i) => (
                                        <figure key={i} style={{ margin: 0 }}>
                                            <img
                                                src={g.url}
                                                alt={g.alt || `${dbProj.title} screenshot ${i + 1}`}
                                                style={{ width: "100%", borderRadius: 12, border: "1px solid rgba(0,0,0,0.08)" }}
                                            />
                                            {g.caption && (
                                                <figcaption style={{ fontSize: 13, color: "#666", marginTop: 6 }}>
                                                    {g.caption}
                                                </figcaption>
                                            )}
                                        </figure>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <section className={styles.sectionBlock}>
                    <div className="container">
                        <div className={styles.ctaBanner}>
                            <h2>Planning a similar project?</h2>
                            <p>Get in touch with Digiadexa to discuss your goals, timeline, and scope.</p>
                            <Link href="/contact" className="theme-btn">
                                Contact Digiadexa <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        );
    }

    // Fallback to existing Concept Demos
    const item = portfolioConceptDemos.find((demo) => demo.slug === params.slug);
    if (!item) {
        const redirectSlug = await getPublishedRedirectTarget("portfolio", params.slug);
        if (redirectSlug) permanentRedirect(`/portfolio/${redirectSlug}`);
        notFound();
    }

    return (
        <main className={styles.innerPage}>
            <section className={styles.heroSection}>
                <div className="container">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Portfolio", href: "/portfolio" },
                            { label: item.title },
                        ]}
                    />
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
