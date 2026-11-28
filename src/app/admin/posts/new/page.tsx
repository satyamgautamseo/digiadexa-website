import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import PostEditorForm from "@/components/admin/PostEditorForm";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    return (
        <AdminShell adminEmail={session.email} pageTitle="New Post" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Blog", href: "/admin/posts" }, { label: "New Post" }]}>
            <PostEditorForm />
        </AdminShell>
    );
}
