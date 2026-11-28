import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import styles from "@/components/admin/admin.module.css";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    let publishedPosts = 0;
    let draftPosts = 0;
    let publishedServices = 0;
    let publishedPortfolio = 0;
    let newLeadsCount = 0;
    let totalLeadsCount = 0;
    let dbError = "";
    let recentLeads: Array<{
        id: number;
        name: string;
        email: string;
        service: string;
        status: string;
        createdAt: Date;
    }> = [];

    try {
        [
            publishedPosts,
            draftPosts,
            publishedServices,
            publishedPortfolio,
            newLeadsCount,
            totalLeadsCount,
            recentLeads,
        ] = await Promise.all([
            prisma.post.count({ where: { status: "published" } }),
            prisma.post.count({ where: { status: "draft" } }),
            prisma.service.count({ where: { status: "published" } }),
            prisma.portfolioProject.count({ where: { status: "published" } }),
            prisma.lead.count({ where: { status: "new" } }),
            prisma.lead.count(),
            prisma.lead.findMany({
                take: 5,
                orderBy: { createdAt: "desc" },
                select: { id: true, name: true, email: true, service: true, status: true, createdAt: true },
            }),
        ]);
    } catch {
        dbError = "Database connection is not configured or migrations have not been run yet.";
    }

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Dashboard"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Dashboard" }]}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Dashboard</h1>
                    <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                        Overview of your website content, services, portfolio, blog, and leads.
                    </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <Link href="/admin/posts/new" className={styles.btnPrimary}>+ Add Blog</Link>
                    <Link href="/admin/services/new" className={styles.btnSecondary}>+ Add Service</Link>
                    <Link href="/admin/portfolio/new" className={styles.btnSecondary}>+ Add Portfolio</Link>
                </div>
            </div>

            {dbError && (
                <div className={styles.card} style={{ borderColor: "#f5c6cb", background: "#fff6f6", marginBottom: 20 }}>
                    <strong>Database Notice:</strong> {dbError}
                </div>
            )}

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Published Posts</div>
                    <div className={styles.statValue}>{publishedPosts}</div>
                    <div className={styles.statSub}>Live on /blog</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Draft Posts</div>
                    <div className={styles.statValue}>{draftPosts}</div>
                    <div className={styles.statSub}>Private to admin</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>CMS Services</div>
                    <div className={styles.statValue}>{publishedServices}</div>
                    <div className={styles.statSub}>Published dynamic services</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Portfolio Projects</div>
                    <div className={styles.statValue}>{publishedPortfolio}</div>
                    <div className={styles.statSub}>Live on /portfolio</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Leads</div>
                    <div className={styles.statValue}>{totalLeadsCount}</div>
                    <div className={styles.statSub}>{newLeadsCount} new awaiting follow-up</div>
                </div>
            </div>

            <div className={styles.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Recent Leads</h2>
                    <Link href="/admin/leads" style={{ fontSize: 13, fontWeight: 600, color: "#e06a1b" }}>
                        Manage Leads →
                    </Link>
                </div>
                {recentLeads.length === 0 ? (
                    <p style={{ color: "#666", margin: 0, fontSize: 14 }}>No enquiry submissions saved yet.</p>
                ) : (
                    <div className={styles.tableWrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Service</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentLeads.map((lead) => (
                                    <tr key={lead.id}>
                                        <td><strong>{lead.name}</strong></td>
                                        <td>{lead.email}</td>
                                        <td>{lead.service}</td>
                                        <td>
                                            <span className={`${styles.statusPill} ${styles[`status${lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}`] || ""}`}>
                                                {lead.status}
                                            </span>
                                        </td>
                                        <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AdminShell>
    );
}
