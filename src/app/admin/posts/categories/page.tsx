import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminCategoriesClient from "@/components/admin/AdminCategoriesClient";

export const dynamic = "force-dynamic";

export default async function AdminPostCategoriesPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const posts = await prisma.post.findMany({ select: { category: true, status: true } });
    const map = new Map<string, { name: string; total: number; published: number; draft: number }>();
    for (const p of posts) {
        const name = (p.category || "Uncategorized").trim() || "Uncategorized";
        const cur = map.get(name) || { name, total: 0, published: 0, draft: 0 };
        cur.total += 1;
        if (p.status === "published") cur.published += 1;
        else cur.draft += 1;
        map.set(name, cur);
    }

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Blog Categories"
            breadcrumbs={[
                { label: "Admin", href: "/admin" },
                { label: "Blog", href: "/admin/posts" },
                { label: "Categories" },
            ]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Blog Categories</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    Review category counts and rename or merge categories across existing posts.
                </p>
            </div>
            <AdminCategoriesClient initialCategories={Array.from(map.values()).sort((a, b) => b.total - a.total)} />
        </AdminShell>
    );
}
