'use client'
import { useState } from "react";
import Link from "next/link";
import styles from "./admin.module.css";

interface CategoryStat {
    name: string;
    total: number;
    published: number;
    draft: number;
}

export default function AdminCategoriesClient({ initialCategories }: { initialCategories: CategoryStat[] }) {
    const [categories, setCategories] = useState<CategoryStat[]>(initialCategories);
    const [editing, setEditing] = useState<string | null>(null);
    const [newName, setNewName] = useState("");
    const [message, setMessage] = useState("");

    const handleRename = async (oldName: string) => {
        if (!newName.trim() || newName.trim() === oldName) {
            setEditing(null);
            return;
        }
        const res = await fetch("/api/admin/posts/categories", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ oldName, newName: newName.trim() }),
        });
        if (res.ok) {
            setMessage(`Renamed "${oldName}" to "${newName.trim()}"`);
            setEditing(null);
            const refresh = await fetch("/api/admin/posts/categories");
            const data = await refresh.json();
            if (refresh.ok) setCategories(data.categories || []);
        }
    };

    return (
        <div className={styles.card}>
            {message && (
                <div style={{ background: "#e6f7ee", color: "#16794c", padding: "10px 14px", borderRadius: 10, marginBottom: 16 }}>
                    {message}
                </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Blog Categories ({categories.length})</h2>
                <Link href="/admin/posts/new" className={styles.btnPrimary}>+ Add New Post</Link>
            </div>

            {categories.length === 0 ? (
                <p style={{ color: "#666", margin: 0 }}>No blog categories yet. Categories are created automatically when you assign them to a blog post.</p>
            ) : (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Category</th>
                                <th>Published</th>
                                <th>Drafts</th>
                                <th>Total Posts</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((cat) => (
                                <tr key={cat.name}>
                                    <td>
                                        {editing === cat.name ? (
                                            <div style={{ display: "flex", gap: 8 }}>
                                                <input
                                                    type="text"
                                                    className={styles.fieldInput}
                                                    value={newName}
                                                    onChange={(e) => setNewName(e.target.value)}
                                                />
                                                <button type="button" onClick={() => handleRename(cat.name)} className={styles.btnPrimary}>Save</button>
                                                <button type="button" onClick={() => setEditing(null)} className={styles.btnSecondary}>Cancel</button>
                                            </div>
                                        ) : (
                                            <strong>{cat.name}</strong>
                                        )}
                                    </td>
                                    <td>{cat.published}</td>
                                    <td>{cat.draft}</td>
                                    <td>{cat.total}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className={styles.btnSecondary}
                                            onClick={() => {
                                                setEditing(cat.name);
                                                setNewName(cat.name);
                                            }}
                                        >
                                            Rename
                                        </button>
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
