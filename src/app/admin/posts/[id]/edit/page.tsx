import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { parseFaqs } from "@/lib/sanitize";
import AdminShell from "@/components/admin/AdminShell";
import PostEditorForm from "@/components/admin/PostEditorForm";

export const dynamic = "force-dynamic";

function toDateTimeLocal(date: Date | null): string {
    if (!date) return "";
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default async function EditPostPage({ params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) notFound();

    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) notFound();

    return (
        <AdminShell adminEmail={session.email} pageTitle={`Edit: ${post.title}`} breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Blog", href: "/admin/posts" }, { label: post.title }]}>
            <PostEditorForm
                initial={{
                    id: post.id,
                    title: post.title,
                    slug: post.slug,
                    excerpt: post.excerpt || "",
                    body: post.body || "",
                    featuredImage: post.featuredImage || "",
                    imageAlt: post.imageAlt || "",
                    author: post.author,
                    category: post.category || "",
                    tags: post.tags || "",
                    status: post.status === "published" ? "published" : "draft",
                    publishedAt: toDateTimeLocal(post.publishedAt),
                    seoTitle: post.seoTitle || "",
                    metaDescription: post.metaDescription || "",
                    canonicalUrl: post.canonicalUrl || "",
                    ogTitle: post.ogTitle || "",
                    ogDescription: post.ogDescription || "",
                    ogImage: post.ogImage || "",
                    noIndex: post.noIndex,
                    faqs: parseFaqs(post.faqs),
                }}
            />
        </AdminShell>
    );
}
