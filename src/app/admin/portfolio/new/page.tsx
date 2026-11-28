import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import PortfolioEditorForm from "@/components/admin/PortfolioEditorForm";

export const dynamic = "force-dynamic";

export default async function NewPortfolioPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="New Project"
            breadcrumbs={[
                { label: "Admin", href: "/admin" },
                { label: "Portfolio", href: "/admin/portfolio" },
                { label: "New Project" },
            ]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Add Portfolio Project</h1>
            </div>
            <PortfolioEditorForm />
        </AdminShell>
    );
}
