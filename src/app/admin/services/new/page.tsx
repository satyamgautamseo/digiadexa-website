import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import ServiceEditorForm from "@/components/admin/ServiceEditorForm";

export const dynamic = "force-dynamic";

export default async function NewServicePage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="New Service"
            breadcrumbs={[
                { label: "Admin", href: "/admin" },
                { label: "Services", href: "/admin/services" },
                { label: "New Service" },
            ]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Add New Service</h1>
            </div>
            <ServiceEditorForm />
        </AdminShell>
    );
}
