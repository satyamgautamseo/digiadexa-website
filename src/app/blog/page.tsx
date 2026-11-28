import type { Metadata } from "next";
import Link from "next/link";
import prisma from "@/lib/prisma";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "@/components/blog/blog.module.css";
import { getSiteUrl, getPageContent } from "@/lib/seo";

export const dynamic = "force-dynamic";

/**
 * Unfiltered valid pagination pages get self-referencing canonicals & indexability.
 * Internal search (?q=), category filters (?category=), and out-of-range pages stay noindex.
 */
export async function generateMetadata({
    searchParams,
}: {
    searchParams: { category?: string; q?: string; page?: string };
}): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const activeCategory = searchParams.category?.trim() || "";
    const query = searchParams.q?.trim() || "";
    const hasFilter = Boolean(activeCategory || query);
    const parsedPage = Number(searchParams.page);
    const page = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

    const pageSeo = await getPageContent("blog");
    const baseTitle = pageSeo?.seoTitle || "Blog | Digiadexa — Insights on AI SEO, Marketing & Web Development";
    const baseDescription =
        pageSeo?.metaDescription ||
        "Practical guides and insights from Digiadexa on AI SEO, Local SEO, performance marketing, web development, and digital growth.";

    let totalPages = 1;
    if (!hasFilter && page > 1) {
        try {
            const totalCount = await prisma.post.count({ where: { status: "published" } });
            totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
        } catch {
            totalPages = 1;
        }
    }

    const isInvalidPage = searchParams.page !== undefined && (Number.isNaN(parsedPage) || parsedPage < 1 || page > totalPages);
    const shouldIndex = !hasFilter && !isInvalidPage;
    const canonical =
        !hasFilter && !isInvalidPage && page > 1
            ? `${siteUrl}/blog?page=${page}`
            : `${siteUrl}/blog`;
    const title = !hasFilter && !isInvalidPage && page > 1 ? `Blog — Page ${page} | Digiadexa` : baseTitle;

    return {
        title,
        description: baseDescription,
        alternates: {
            canonical,
        },
        robots: shouldIndex
            ? { index: true, follow: true }
            : { index: false, follow: true },
        openGraph: {
            title: pageSeo?.ogTitle || title,
            description: pageSeo?.ogDescription || baseDescription,
            url: canonical,
            type: "website",
        },
    };
}

const PAGE_SIZE = 9;

export default async function BlogListingPage({
    searchParams,
}: {
    searchParams: { category?: string; q?: string; page?: string };
}) {
    const activeCategory = searchParams.category?.trim() || "";
    const query = searchParams.q?.trim() || "";
    const currentPage = Math.max(1, Number(searchParams.page) || 1);

    let posts: Array<{
        id: number;
        title: string;
        slug: string;
        excerpt: string | null;
        featuredImage: string | null;
        imageAlt: string | null;
        category: string | null;
        author: string;
        publishedAt: Date | null;
        createdAt: Date;
    }> = [];
    let totalCount = 0;
    let categories: string[] = [];

    try {
        const where: Record<string, unknown> = { status: "published" };
        if (activeCategory) where.category = activeCategory;
        if (query) {
            where.OR = [
                { title: { contains: query } },
                { excerpt: { contains: query } },
                { category: { contains: query } },
            ];
        }

        const [fetchedPosts, count, rawCats] = await Promise.all([
            prisma.post.findMany({
                where,
                orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
                skip: (currentPage - 1) * PAGE_SIZE,
                take: PAGE_SIZE,
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    excerpt: true,
                    featuredImage: true,
                    imageAlt: true,
                    category: true,
                    author: true,
                    publishedAt: true,
                    createdAt: true,
                },
            }),
            prisma.post.count({ where }),
            prisma.post.findMany({
                where: { status: "published", category: { not: null } },
                distinct: ["category"],
                select: { category: true },
            }),
        ]);

        posts = fetchedPosts;
        totalCount = count;
        categories = rawCats
            .map((c) => c.category)
            .filter((c): c is string => Boolean(c && c.trim()));
    } catch {
        // DB not yet configured; render clean empty state
    }

    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

    const buildUrl = (params: { category?: string; q?: string; page?: number }) => {
        const sp = new URLSearchParams();
        const cat = params.category !== undefined ? params.category : activeCategory;
        const qVal = params.q !== undefined ? params.q : query;
        const pg = params.page ?? 1;
        if (cat) sp.set("category", cat);
        if (qVal) sp.set("q", qVal);
        if (pg > 1) sp.set("page", String(pg));
        const str = sp.toString();
        return str ? `/blog?${str}` : "/blog";
    };

    return (
        <main className={styles.blogPage}>
            <div className="container">
                <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
                <div className={styles.heroBox}>
                    <span className={styles.eyebrow}>
                        <i className="ri-article-line" aria-hidden="true" />
                        Digiadexa Journal
                    </span>
                    <h1 className={styles.pageTitle}>Insights &amp; Guides for Modern Digital Growth</h1>
                    <p className={styles.pageSub}>
                        Practical playbooks on AI SEO, search visibility, paid media, web engineering, and brand design.
                    </p>
                </div>

                {/* Category Filters & Search */}
                <div className={styles.filterBar}>
                    <div className={styles.categoryPills} role="navigation" aria-label="Blog categories">
                        <Link
                            href={buildUrl({ category: "", page: 1 })}
                            className={`${styles.catPill} ${!activeCategory ? styles.catPillActive : ""}`}
                        >
                            All Posts
                        </Link>
                        {categories.map((cat) => (
                            <Link
                                key={cat}
                                href={buildUrl({ category: cat, page: 1 })}
                                className={`${styles.catPill} ${activeCategory === cat ? styles.catPillActive : ""}`}
                            >
                                {cat}
                            </Link>
                        ))}
                    </div>

                    <form action="/blog" method="get" className={styles.searchForm}>
                        {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
                        <input
                            type="search"
                            name="q"
                            defaultValue={query}
                            placeholder="Search articles..."
                            className={styles.searchInput}
                            aria-label="Search blog articles"
                        />
                        <button type="submit" className="theme-btn" style={{ padding: "8px 18px", fontSize: 13 }}>
                            Search
                        </button>
                    </form>
                </div>

                {/* Posts Grid */}
                {posts.length === 0 ? (
                    <div
                        style={{
                            background: "#fff",
                            border: "1px solid rgba(0,0,0,0.08)",
                            borderRadius: 18,
                            padding: "48px 24px",
                            textAlign: "center",
                        }}
                    >
                        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No published articles yet</h2>
                        <p style={{ color: "#666", marginBottom: 20 }}>
                            {query || activeCategory
                                ? "Try clearing your search or category filter."
                                : "New articles published from the Digiadexa admin will appear here."}
                        </p>
                        {(query || activeCategory) && (
                            <Link href="/blog" className="theme-btn">
                                Reset Filters
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className={styles.postsGrid}>
                        {posts.map((post) => {
                            const displayDate = post.publishedAt || post.createdAt;
                            return (
                                <article key={post.id} className={styles.postCard}>
                                    {post.featuredImage && (
                                        <Link href={`/blog/${post.slug}`}>
                                            <img
                                                src={post.featuredImage}
                                                alt={post.imageAlt || post.title}
                                                className={styles.cardImg}
                                            />
                                        </Link>
                                    )}
                                    <div className={styles.cardBody}>
                                        <div className={styles.cardMeta}>
                                            {post.category && <span>{post.category}</span>}
                                            <span style={{ color: "#888" }}>
                                                {new Date(displayDate).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </span>
                                        </div>
                                        <h2 className={styles.cardTitle}>
                                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                        </h2>
                                        {post.excerpt && <p className={styles.cardExcerpt}>{post.excerpt}</p>}
                                        <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                                            Read Article <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <nav className={styles.pagination} aria-label="Blog pagination">
                        {currentPage > 1 && (
                            <Link href={buildUrl({ page: currentPage - 1 })} className={styles.catPill}>
                                ← Previous
                            </Link>
                        )}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                            <Link
                                key={pg}
                                href={buildUrl({ page: pg })}
                                className={`${styles.catPill} ${pg === currentPage ? styles.catPillActive : ""}`}
                            >
                                {pg}
                            </Link>
                        ))}
                        {currentPage < totalPages && (
                            <Link href={buildUrl({ page: currentPage + 1 })} className={styles.catPill}>
                                Next →
                            </Link>
                        )}
                    </nav>
                )}
            </div>
        </main>
    );
}
