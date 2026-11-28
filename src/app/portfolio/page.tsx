import type { Metadata } from "next";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { buildPageMetadata, getPageContent } from "@/lib/seo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PortfolioGrid, { type PublishedPortfolioCard } from "./PortfolioGrid";
import styles from "@/components/pages/innerPages.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const pageSeo = await getPageContent("portfolio");
    return buildPageMetadata(pageSeo, {
        title: "Portfolio & Concept Demos | Digiadexa — Marketing, Web & Software Blueprints",
        description:
            "Explore Digiadexa's published work and concept demos across SEO, AI SEO, Local SEO, performance marketing, social media, website development, software portals, and mobile apps.",
        path: "/portfolio",
    });
}

const PortfolioPage = async () => {
    let dbProjects: PublishedPortfolioCard[] = [];
    try {
        dbProjects = await prisma.portfolioProject.findMany({
            where: { status: "published" },
            orderBy: [{ featured: "desc" }, { displayOrder: "asc" }, { publishedAt: "desc" }],
            select: {
                slug: true,
                title: true,
                category: true,
                shortDescription: true,
                coverImage: true,
                coverImageAlt: true,
                serviceType: true,
                industry: true,
                tags: true,
            },
        });
    } catch {
        dbProjects = [];
    }

    return (
        <main className={styles.innerPage}>
            {/* 1. Hero */}
            <section className={styles.heroSection}>
                <div className="container">
                    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]} />
                    <div className={styles.heroCenter}>
                        <span className={styles.eyebrow}>
                            <i className="ri-folder-open-line" aria-hidden="true" />
                            PORTFOLIO &amp; CONCEPT DEMOS
                        </span>
                        <h1 className={styles.heroTitle}>
                            Selected work &amp; blueprints across{" "}
                            <span className={styles.heroHighlight}>marketing &amp; software</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            Browse published Digiadexa projects and clearly labelled concept demos illustrating how we structure SEO, paid acquisition, websites, portals, and mobile apps.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. Filterable Portfolio Grid */}
            <section className={styles.sectionBlock} style={{ paddingTop: "16px" }}>
                <div className="container">
                    <PortfolioGrid dbProjects={dbProjects} />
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
