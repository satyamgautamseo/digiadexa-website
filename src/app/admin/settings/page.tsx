import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { getSiteSettings, getLocalBusinessReadiness } from "@/lib/seo";
import AdminShell from "@/components/admin/AdminShell";
import AdminSettingsClient from "@/components/admin/AdminSettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const settings = await getSiteSettings();
    const localBusiness = getLocalBusinessReadiness(settings);

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Settings"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Settings" }]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Site Settings &amp; Business Details</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    Configure verified business contact info, WhatsApp, social profiles, logos, and global SEO defaults.
                </p>
            </div>
            <AdminSettingsClient initialSettings={settings} initialLocalBusiness={localBusiness} />
        </AdminShell>
    );
}
