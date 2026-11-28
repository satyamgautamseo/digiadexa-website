import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getPublishedRedirectTarget } from "@/lib/redirects";
import { extractTocAndAddIds, parseFaqs, parseTags, sanitizeHtml, wrapTablesForScroll } from "@/lib/sanitize";
import GooglePreferredSource from "@/components/blog/GooglePreferredSource";
import ArticleToc from "@/components/blog/ArticleToc";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "@/components/blog/blog.module.css";

export const dynamic = "force-dynamic";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://digiadexa.com").replace(/\/$/, "");

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    try {
        const post = await prisma.post.findFirst({
            where: { slug: params.slug, status: "published" },
        });
        if (!post) return {};

        const title = post.seoTitle || post.title;
        const description = post.metaDescription || post.excerpt || undefined;
        const canonical = post.canonicalUrl || `${SITE_URL}/blog/${post.slug}`;
        const ogImg = post.ogImage || post.featuredImage || undefined;

        return {
            title: `${title} | Digiadexa`,
            description,
            alternates: { canonical },
            robots: post.noIndex ? { index: false, follow: false } : { index: true, follow: true },
            openGraph: {
                title: post.ogTitle || title,
                description: post.ogDescription || description,
                url: canonical,
                type: "article",
                publishedTime: (post.publishedAt || post.createdAt).toISOString(),
                modifiedTime: post.updatedAt.toISOString(),
                authors: [post.author],
                images: ogImg ? [{ url: ogImg, alt: post.imageAlt || title }] : undefined,
            },
        };
    } catch {
        return {};
    }
}

export default async function SingleBlogPostPage({
    params,
}: {
    params: { slug: string };
}) {
    const post = await prisma.post
        .findFirst({
            where: { slug: params.slug, status: "published" },
        })
        .catch(() => null);

    if (!post) {
        const redirectSlug = await getPublishedRedirectTarget("post", params.slug);
        if (redirectSlug) permanentRedirect(`/blog/${redirectSlug}`);
        notFound();
    }

    const safeBody = sanitizeHtml(post.body || "");
    const { html: bodyWithIds, headings } = extractTocAndAddIds(safeBody);
    const renderedBody = wrapTablesForScroll(bodyWithIds, styles.tableScrollWrap);
    const faqs = parseFaqs(post.faqs);
    const tags = parseTags(post.tags);
    const publishedDate = post.publishedAt || post.createdAt;
    const canonical = post.canonicalUrl || `${SITE_URL}/blog/${post.slug}`;

    // Related published posts
    const relatedPosts = await prisma.post
        .findMany({
            where: {
                status: "published",
                id: { not: post.id },
                ...(post.category ? { category: post.category } : {}),
            },
            orderBy: { publishedAt: "desc" },
            take: 3,
            select: {
                id: true,
                title: true,
                slug: true,
                excerpt: true,
                featuredImage: true,
                imageAlt: true,
                category: true,
                publishedAt: true,
                createdAt: true,
            },
        })
        .catch(() => []);

    // BlogPosting JSON-LD from real visible post data
    const blogPostingSchema: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription || post.excerpt || post.title,
        author: {
            "@type": "Person",
            name: post.author,
        },
        publisher: {
            "@type": "Organization",
            name: "Digiadexa",
            url: SITE_URL,
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/images/logos/logo-header.png`,
            },
        },
        datePublished: publishedDate.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonical,
        },
    };
    if (post.featuredImage) {
        blogPostingSchema.image = [post.featuredImage.startsWith("http") ? post.featuredImage : `${SITE_URL}${post.featuredImage}`];
    }

    // FAQPage JSON-LD only when FAQs are saved and visibly rendered
    const faqSchema =
        faqs.length > 0
            ? {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({
                      "@type": "Question",
                      name: f.question,
                      acceptedAnswer: {
                          "@type": "Answer",
                          text: f.answer,
                      },
                  })),
              }
            : null;

    return (
        <main className={styles.blogPage}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}

            <div className="container">
                <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
                <div style={{ marginBottom: 20 }}>
                    <Link href="/blog" style={{ fontSize: 14, fontWeight: 600, color: "#555", textDecoration: "none" }}>
                        ← Back to Blog
                    </Link>
                </div>

                <div className={styles.articleLayout}>
                    <article className={styles.articleMain}>
                        {post.category && (
                            <Link
                                href={`/blog?category=${encodeURIComponent(post.category)}`}
                                className={styles.eyebrow}
                                style={{ textDecoration: "none" }}
                            >
                                {post.category}
                            </Link>
                        )}

                        <h1 className={styles.articleTitle}>{post.title}</h1>
                        {post.excerpt && <p className={styles.articleExcerpt}>{post.excerpt}</p>}

                        <div className={styles.bylineRow}>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
                                <span>
                                    <strong>By {post.author}</strong>
                                </span>
                                <span>
                                    Published:{" "}
                                    {new Date(publishedDate).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                <span>
                                    Updated:{" "}
                                    {new Date(post.updatedAt).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                            </div>

                            {/* Official Google Add as Preferred Source */}
                            <GooglePreferredSource slug={post.slug} />
                        </div>

                        {post.featuredImage && (
                            <img
                                src={post.featuredImage}
                                alt={post.imageAlt || post.title}
                                className={styles.featuredImg}
                            />
                        )}

                        {/* Collapsible Contents on Mobile only */}
                        <ArticleToc headings={headings} variant="mobile" />

                        <div
                            className={styles.articleBody}
                            dangerouslySetInnerHTML={{ __html: renderedBody }}
                        />

                        {tags.length > 0 && (
                            <div className={styles.tagRow}>
                                {tags.map((tag) => (
                                    <span key={tag} className={styles.tagChip}>
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Visible FAQ section (matches FAQPage JSON-LD) */}
                        {faqs.length > 0 && (
                            <section className={styles.faqSection} aria-labelledby="post-faqs-heading">
                                <h2 id="post-faqs-heading" style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>
                                    Frequently Asked Questions
                                </h2>
                                {faqs.map((faq, idx) => (
                                    <div key={idx} className={styles.faqItem}>
                                        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
                                            {faq.question}
                                        </h3>
                                        <p style={{ margin: 0, color: "#444", lineHeight: 1.6 }}>{faq.answer}</p>
                                    </div>
                                ))}
                            </section>
                        )}

                        {/* Inline Start Your Project Card on Mobile only */}
                        <div className={styles.mobileEnquiryWrap}>
                            <div className={styles.enquiryCard}>
                                <h2>Start Your Project</h2>
                                <p>
                                    Need help with SEO, performance marketing, or custom web development? Let&apos;s plan your next growth milestone.
                                </p>
                                <Link href="/contact" className="theme-btn" style={{ width: "100%", textAlign: "center", justifyContent: "center" }}>
                                    Book a Discovery Call
                                </Link>
                            </div>
                        </div>
                    </article>

                    {/* Sticky Right Sidebar on Desktop only */}
                    <aside className={styles.desktopSidebar}>
                        <ArticleToc headings={headings} variant="desktop" />
                        <div className={styles.enquiryCard}>
                            <h2>Start Your Project</h2>
                            <p>
                                Need help with SEO, performance marketing, or custom web development? Let&apos;s plan your next growth milestone.
                            </p>
                            <Link href="/contact" className="theme-btn" style={{ width: "100%", textAlign: "center", justifyContent: "center" }}>
                                Book a Discovery Call
                            </Link>
                        </div>
                    </aside>
                </div>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <section style={{ marginTop: 56 }} aria-labelledby="related-posts-heading">
                        <h2 id="related-posts-heading" style={{ fontSize: 26, fontWeight: 800, marginBottom: 22 }}>
                            Related Articles
                        </h2>
                        <div className={styles.postsGrid}>
                            {relatedPosts.map((rp) => (
                                <article key={rp.id} className={styles.postCard}>
                                    {rp.featuredImage && (
                                        <Link href={`/blog/${rp.slug}`}>
                                            <img
                                                src={rp.featuredImage}
                                                alt={rp.imageAlt || rp.title}
                                                className={styles.cardImg}
                                            />
                                        </Link>
                                    )}
                                    <div className={styles.cardBody}>
                                        <div className={styles.cardMeta}>
                                            {rp.category && <span>{rp.category}</span>}
                                        </div>
                                        <h3 className={styles.cardTitle}>
                                            <Link href={`/blog/${rp.slug}`}>{rp.title}</Link>
                                        </h3>
                                        {rp.excerpt && <p className={styles.cardExcerpt}>{rp.excerpt}</p>}
                                        <Link href={`/blog/${rp.slug}`} className={styles.readMore}>
                                            Read Article <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
