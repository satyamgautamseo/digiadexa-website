import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminLeadsClient, { type AdminLeadRow } from "@/components/admin/AdminLeadsClient";
import styles from "@/components/admin/admin.module.css";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    let rows: AdminLeadRow[] = [];
    let dbError = "";

    try {
        const leads = await prisma.lead.findMany({
            orderBy: { createdAt: "desc" },
        });
        rows = leads.map((l) => ({
            id: l.id,
            name: l.name,
            email: l.email,
            company: l.company,
            service: l.service,
            message: l.message,
            sourcePage: l.sourcePage,
            status: l.status,
            createdAt: l.createdAt.toISOString(),
        }));
    } catch {
        dbError = "Database is not connected or migrations have not been run yet.";
    }

    return (
        <AdminShell adminEmail={session.email} pageTitle="Leads" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Leads" }]}>
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Enquiry Leads</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    All contact and service enquiry submissions saved from your website forms.
                </p>
            </div>

            {dbError ? (
                <div className={styles.card}>{dbError}</div>
            ) : (
                <AdminLeadsClient initialLeads={rows} />
            )}
        </AdminShell>
    );
}
