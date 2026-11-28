import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminMediaClient from "@/components/admin/AdminMediaClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Media Library"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Media Library" }]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Media Library</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    Upload, browse, edit alt text, and reuse images across services, portfolio, and blog posts.
                </p>
            </div>
            <AdminMediaClient />
        </AdminShell>
    );
}
