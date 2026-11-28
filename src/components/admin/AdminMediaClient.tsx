'use client'
import { useEffect, useState } from "react";
import styles from "./admin.module.css";

interface MediaAsset {
    id: number;
    url: string;
    provider: string;
    altText: string | null;
    fileName: string;
    mimeType: string;
    sizeBytes: number;
    width: number | null;
    height: number | null;
    createdAt: string;
    usedIn: string[];
}

export default function AdminMediaClient() {
    const [assets, setAssets] = useState<MediaAsset[]>([]);
    const [storage, setStorage] = useState<{ configured: boolean; missingEnvVars: string[] }>({
        configured: false,
        missingEnvVars: [],
    });
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [uploading, setUploading] = useState(false);
    const [uploadAlt, setUploadAlt] = useState("");
    const [extUrl, setExtUrl] = useState("");
    const [extAlt, setExtAlt] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadMedia = async (q = "") => {
        setLoading(true);
        try {
            const res = await fetch(`/api/admin/media${q ? `?q=${encodeURIComponent(q)}` : ""}`);
            const data = await res.json();
            if (res.ok) {
                setAssets(data.assets || []);
                setStorage(data.storage || { configured: false, missingEnvVars: [] });
            }
        } catch {
            setError("Failed to load media library");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadMedia();
    }, []);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError("");
        setSuccess("");
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append("file", file);
            fd.append("altText", uploadAlt.trim());
            const res = await fetch("/api/admin/media", { method: "POST", body: fd });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Upload failed");
            } else {
                setSuccess(`Uploaded "${data.asset.fileName}"`);
                setUploadAlt("");
                await loadMedia(search);
            }
        } catch {
            setError("Upload failed");
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    };

    const handleRegisterUrl = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (!extUrl.trim()) return;
        const res = await fetch("/api/admin/media", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: extUrl.trim(), altText: extAlt.trim() }),
        });
        const data = await res.json();
        if (!res.ok) {
            setError(data.error || "Failed to register URL");
        } else {
            setSuccess("Image URL saved to Media Library");
            setExtUrl("");
            setExtAlt("");
            await loadMedia(search);
        }
    };

    const handleUpdateAlt = async (id: number, altText: string) => {
        const res = await fetch(`/api/admin/media/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ altText }),
        });
        if (res.ok) {
            setSuccess("Alt text updated");
        }
    };

    const handleDelete = async (asset: MediaAsset) => {
        const inUseWarning =
            asset.usedIn.length > 0
                ? `WARNING: This image is currently used in:\n- ${asset.usedIn.join("\n- ")}\n\nDelete anyway?`
                : `Delete "${asset.fileName}" from Media Library?`;
        if (!confirm(inUseWarning)) return;

        const res = await fetch(`/api/admin/media/${asset.id}`, { method: "DELETE" });
        if (res.ok) {
            setAssets((prev) => prev.filter((a) => a.id !== asset.id));
        }
    };

    return (
        <div>
            {error && (
                <div style={{ background: "#fff1f0", color: "#c0392b", padding: "12px 16px", borderRadius: 12, marginBottom: 16 }}>
                    {error}
                </div>
            )}
            {success && (
                <div style={{ background: "#e6f7ee", color: "#16794c", padding: "12px 16px", borderRadius: 12, marginBottom: 16 }}>
                    {success}
                </div>
            )}

            <div className={styles.formGrid} style={{ marginBottom: 24 }}>
                <div className={styles.card}>
                    <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Upload Image (Database Storage)</h2>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Default Alt Text (recommended)</label>
                        <input
                            type="text"
                            className={styles.fieldInput}
                            value={uploadAlt}
                            onChange={(e) => setUploadAlt(e.target.value)}
                            placeholder="Describe the image for accessibility & SEO"
                        />
                    </div>
                    <label
                        className={styles.btnPrimary}
                        style={{ cursor: uploading ? "wait" : "pointer" }}
                    >
                        {uploading ? "Uploading..." : "Choose & Upload Image (max 5MB)"}
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml,image/gif"
                            onChange={handleUpload}
                            disabled={uploading}
                            style={{ display: "none" }}
                        />
                    </label>
                </div>

                <form onSubmit={handleRegisterUrl} className={styles.card}>
                    <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Register Existing / CDN Image URL</h2>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Image URL</label>
                        <input
                            type="text"
                            className={styles.fieldInput}
                            value={extUrl}
                            onChange={(e) => setExtUrl(e.target.value)}
                            placeholder="https://... or /images/..."
                            required
                        />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Alt Text</label>
                        <input
                            type="text"
                            className={styles.fieldInput}
                            value={extAlt}
                            onChange={(e) => setExtAlt(e.target.value)}
                            placeholder="Image description"
                        />
                    </div>
                    <button type="submit" className={styles.btnSecondary}>Save to Library</button>
                </form>
            </div>

            <div className={styles.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Library ({assets.length})</h2>
                    <div style={{ display: "flex", gap: 8 }}>
                        <input
                            type="text"
                            className={styles.fieldInput}
                            style={{ width: 260 }}
                            placeholder="Search filename or alt text..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && loadMedia(search)}
                        />
                        <button type="button" onClick={() => loadMedia(search)} className={styles.btnSecondary}>
                            Search
                        </button>
                    </div>
                </div>

                {loading ? (
                    <p style={{ color: "#666" }}>Loading media assets...</p>
                ) : assets.length === 0 ? (
                    <p style={{ color: "#666", margin: 0 }}>No media assets saved yet.</p>
                ) : (
                    <div className={styles.mediaGrid}>
                        {assets.map((asset) => (
                            <div key={asset.id} className={styles.mediaCard}>
                                <div className={styles.mediaThumbWrap}>
                                    <img src={asset.url} alt={asset.altText || asset.fileName} />
                                </div>
                                <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                        {asset.fileName}
                                    </div>
                                    <div style={{ fontSize: 11.5, color: "#666" }}>
                                        {asset.mimeType} {asset.sizeBytes ? `• ${Math.round(asset.sizeBytes / 1024)} KB` : ""}
                                        {asset.width && asset.height ? ` • ${asset.width}×${asset.height}` : ""}
                                    </div>
                                    <input
                                        type="text"
                                        className={styles.fieldInput}
                                        style={{ padding: "6px 9px", fontSize: 12 }}
                                        defaultValue={asset.altText || ""}
                                        placeholder="Alt text..."
                                        onBlur={(e) => handleUpdateAlt(asset.id, e.target.value)}
                                    />
                                    {asset.usedIn.length > 0 && (
                                        <div style={{ fontSize: 11, color: "#16794c", background: "#e6f7ee", padding: "4px 8px", borderRadius: 6 }}>
                                            Used in: {asset.usedIn.slice(0, 2).join(", ")}
                                            {asset.usedIn.length > 2 ? ` +${asset.usedIn.length - 2}` : ""}
                                        </div>
                                    )}
                                    <div style={{ display: "flex", gap: 6, marginTop: "auto" }}>
                                        <button
                                            type="button"
                                            className={styles.btnSecondary}
                                            style={{ flex: 1, justifyContent: "center", padding: "6px 8px", fontSize: 12 }}
                                            onClick={() => {
                                                navigator.clipboard.writeText(asset.url);
                                                setSuccess("Image URL copied");
                                            }}
                                        >
                                            Copy URL
                                        </button>
                                        <button
                                            type="button"
                                            className={styles.btnDanger}
                                            style={{ padding: "6px 10px", fontSize: 12 }}
                                            onClick={() => handleDelete(asset)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
