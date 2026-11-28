import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminContentClient from "@/components/admin/AdminContentClient";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const pages = await prisma.pageContent.findMany({ orderBy: { pageKey: "asc" } });

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Website Content"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Website Content" }]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Website Content &amp; Pages</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    Manage homepage sections, visibility, and SEO settings for public pages without altering code or design.
                </p>
            </div>
            <AdminContentClient initialPages={pages} />
        </AdminShell>
    );
}
