import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPostsClient, { type AdminPostRow } from "@/components/admin/AdminPostsClient";
import styles from "@/components/admin/admin.module.css";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    let rows: AdminPostRow[] = [];
    let dbError = "";

    try {
        const posts = await prisma.post.findMany({
            orderBy: { updatedAt: "desc" },
            select: {
                id: true,
                title: true,
                slug: true,
                category: true,
                status: true,
                publishedAt: true,
                updatedAt: true,
            },
        });
        rows = posts.map((p) => ({
            ...p,
            publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
            updatedAt: p.updatedAt.toISOString(),
        }));
    } catch {
        dbError = "Database is not connected or migrations have not been run yet.";
    }

    return (
        <AdminShell adminEmail={session.email} pageTitle="Blog Posts" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Blog", href: "/admin/posts" }, { label: "All Posts" }]}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Blog Posts</h1>
                    <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                        Create, edit, publish, unpublish, or delete blog articles.
                    </p>
                </div>
                <Link href="/admin/posts/new" className={styles.btnPrimary}>+ New Post</Link>
            </div>

            {dbError ? (
                <div className={styles.card}>{dbError}</div>
            ) : (
                <AdminPostsClient initialPosts={rows} />
            )}
        </AdminShell>
    );
}
