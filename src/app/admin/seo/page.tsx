import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { getSiteUrl, getSiteSettings, getLocalBusinessReadiness } from "@/lib/seo";
import AdminShell from "@/components/admin/AdminShell";
import styles from "@/components/admin/admin.module.css";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const siteUrl = getSiteUrl();
    const settings = await getSiteSettings();
    const localBusiness = getLocalBusinessReadiness(settings);

    const [posts, services, projects, pages] = await Promise.all([
        prisma.post.findMany({ select: { slug: true, status: true, noIndex: true, updatedAt: true } }),
        prisma.service.findMany({ select: { slug: true, status: true, noIndex: true, updatedAt: true } }),
        prisma.portfolioProject.findMany({ select: { slug: true, status: true, noIndex: true, updatedAt: true } }),
        prisma.pageContent.findMany({ select: { pageKey: true, noIndex: true, seoTitle: true, updatedAt: true } }),
    ]);

    const includedPosts = posts.filter((p) => p.status === "published" && !p.noIndex);
    const excludedPosts = posts.length - includedPosts.length;
    const includedServices = services.filter((s) => s.status === "published" && !s.noIndex);
    const includedProjects = projects.filter((p) => p.status === "published" && !p.noIndex);

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="SEO & Sitemap"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "SEO & Sitemap" }]}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>SEO &amp; Dynamic Sitemap</h1>
                    <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                        Live overview of indexed URLs, excluded drafts/noindex items, and structured data status.
                    </p>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                    <Link href="/sitemap.xml" target="_blank" className={styles.btnPrimary}>View /sitemap.xml ↗</Link>
                    <Link href="/admin/content" className={styles.btnSecondary}>Edit Page SEO</Link>
                </div>
            </div>

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Indexed Blog Posts</div>
                    <div className={styles.statValue}>{includedPosts.length}</div>
                    <div className={styles.statSub}>{excludedPosts} draft/noindex excluded</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Indexed CMS Services</div>
                    <div className={styles.statValue}>{includedServices.length}</div>
                    <div className={styles.statSub}>+ 9 built-in service routes</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Indexed Portfolio Items</div>
                    <div className={styles.statValue}>{includedProjects.length}</div>
                    <div className={styles.statSub}>Published &amp; indexable</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Configured Page SEO</div>
                    <div className={styles.statValue}>{pages.length}</div>
                    <div className={styles.statSub}>Base domain: {siteUrl}</div>
                </div>
            </div>

            <div className={styles.card} style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Structured Data (JSON-LD) Status</h2>
                <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, fontSize: 14 }}>
                    <li><strong>Organization &amp; WebSite:</strong> Active on homepage using verified Digiadexa settings.</li>
                    <li>
                        <strong>LocalBusiness:</strong>{" "}
                        {localBusiness.ready
                            ? "Active (all required fields verified)."
                            : `Disabled until verified in Settings (missing: ${localBusiness.missingFields.join(", ")}).`}
                    </li>
                    <li><strong>AboutPage &amp; ContactPage:</strong> Active on <code>/about</code> and <code>/contact</code>.</li>
                    <li><strong>Service &amp; WebPage:</strong> Active on dynamic service pages.</li>
                    <li><strong>CreativeWork:</strong> Active on published portfolio detail pages.</li>
                    <li><strong>BlogPosting &amp; FAQPage:</strong> Active on blog posts (FAQPage emitted only when visible FAQs exist).</li>
                    <li><strong>BreadcrumbList:</strong> Active on public inner pages matching visible breadcrumbs.</li>
                </ul>
            </div>

            <div className={styles.card}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Dynamic Sitemap Preview</h2>
                <p style={{ fontSize: 13.5, color: "#666", marginBottom: 12 }}>
                    Admin routes (<code>/admin/*</code>), login, APIs, drafts, and <code>noindex</code> items are automatically excluded.
                </p>
                <div style={{ display: "grid", gap: 6, fontSize: 13 }}>
                    <div><code>{siteUrl}/</code></div>
                    <div><code>{siteUrl}/about</code></div>
                    <div><code>{siteUrl}/contact</code></div>
                    <div><code>{siteUrl}/portfolio</code></div>
                    <div><code>{siteUrl}/blog</code></div>
                    {includedServices.map((s) => (
                        <div key={`svc-${s.slug}`}><code>{siteUrl}/services/{s.slug}</code></div>
                    ))}
                    {includedProjects.map((p) => (
                        <div key={`proj-${p.slug}`}><code>{siteUrl}/portfolio/{p.slug}</code></div>
                    ))}
                    {includedPosts.map((p) => (
                        <div key={`post-${p.slug}`}><code>{siteUrl}/blog/{p.slug}</code></div>
                    ))}
                </div>
            </div>
        </AdminShell>
    );
}
