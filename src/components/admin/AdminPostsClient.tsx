'use client'
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./admin.module.css";

export interface AdminPostRow {
    id: number;
    title: string;
    slug: string;
    category: string | null;
    status: string;
    publishedAt: string | null;
    updatedAt: string;
}

export default function AdminPostsClient({ initialPosts }: { initialPosts: AdminPostRow[] }) {
    const router = useRouter();
    const [posts, setPosts] = useState(initialPosts);
    const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
    const [search, setSearch] = useState("");
    const [busyId, setBusyId] = useState<number | null>(null);

    const visiblePosts = posts.filter((p) => {
        if (filter !== "all" && p.status !== filter) return false;
        if (search.trim()) {
            const q = search.toLowerCase();
            return (
                p.title.toLowerCase().includes(q) ||
                p.slug.toLowerCase().includes(q) ||
                (p.category || "").toLowerCase().includes(q)
            );
        }
        return true;
    });

    const togglePublish = async (post: AdminPostRow) => {
        setBusyId(post.id);
        const nextStatus = post.status === "published" ? "draft" : "published";
        const res = await fetch(`/api/admin/posts/${post.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: nextStatus }),
        });
        if (res.ok) {
            setPosts((prev) =>
                prev.map((p) => (p.id === post.id ? { ...p, status: nextStatus } : p))
            );
            router.refresh();
        }
        setBusyId(null);
    };

    const deletePost = async (post: AdminPostRow) => {
        if (!window.confirm(`Delete "${post.title}" permanently?`)) return;
        setBusyId(post.id);
        const res = await fetch(`/api/admin/posts/${post.id}`, { method: "DELETE" });
        if (res.ok) {
            setPosts((prev) => prev.filter((p) => p.id !== post.id));
            router.refresh();
        }
        setBusyId(null);
    };

    return (
        <div className={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {(["all", "published", "draft"] as const).map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setFilter(tab)}
                            className={filter === tab ? styles.btnPrimary : styles.btnSecondary}
                            style={{ textTransform: "capitalize" }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <input
                    type="search"
                    className={styles.fieldInput}
                    style={{ maxWidth: 280 }}
                    placeholder="Search title, slug, category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {visiblePosts.length === 0 ? (
                <p style={{ color: "#666", margin: 0 }}>No blog posts match your filter.</p>
            ) : (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Updated</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visiblePosts.map((post) => (
                                <tr key={post.id}>
                                    <td>
                                        <strong>{post.title}</strong>
                                        <div style={{ fontSize: 12, color: "#777" }}>/blog/{post.slug}</div>
                                    </td>
                                    <td>{post.category || "—"}</td>
                                    <td>
                                        <span className={`${styles.statusPill} ${post.status === "published" ? styles.statusPublished : styles.statusDraft}`}>
                                            {post.status}
                                        </span>
                                    </td>
                                    <td>{new Date(post.updatedAt).toLocaleDateString()}</td>
                                    <td>
                                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                            <Link href={`/admin/posts/${post.id}/edit`} className={styles.btnSecondary}>Edit</Link>
                                            <button
                                                type="button"
                                                disabled={busyId === post.id}
                                                onClick={() => togglePublish(post)}
                                                className={styles.btnSecondary}
                                            >
                                                {post.status === "published" ? "Unpublish" : "Publish"}
                                            </button>
                                            <button
                                                type="button"
                                                disabled={busyId === post.id}
                                                onClick={() => deletePost(post)}
                                                className={styles.btnDanger}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
