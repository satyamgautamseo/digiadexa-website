'use client'
import { useEffect, useState } from "react";
import styles from "./admin.module.css";

interface MediaAssetItem {
    id: number;
    url: string;
    altText: string | null;
    fileName: string;
    mimeType: string;
    sizeBytes: number;
}

interface MediaPickerModalProps {
    open: boolean;
    onClose: () => void;
    onSelect: (asset: { url: string; altText: string }) => void;
}

export default function MediaPickerModal({ open, onClose, onSelect }: MediaPickerModalProps) {
    const [assets, setAssets] = useState<MediaAssetItem[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [storageConfigured, setStorageConfigured] = useState(true);
    const [missingVars, setMissingVars] = useState<string[]>([]);
    const [error, setError] = useState("");
    const [altInput, setAltInput] = useState("");

    const loadAssets = async (q = "") => {
        setLoading(true);
        try {
            const res = await fetch(`/api/admin/media${q ? `?q=${encodeURIComponent(q)}` : ""}`);
            const data = await res.json();
            if (res.ok) {
                setAssets(data.assets || []);
                setStorageConfigured(Boolean(data.storage?.configured));
                setMissingVars(data.storage?.missingEnvVars || []);
            }
        } catch {
            setError("Failed to load media library");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (open) loadAssets(search);
    }, [open]);

    if (!open) return null;

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError("");
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append("file", file);
            if (altInput.trim()) fd.append("altText", altInput.trim());
            const res = await fetch("/api/admin/media", { method: "POST", body: fd });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Upload failed");
            } else if (data.asset) {
                setAssets((prev) => [data.asset, ...prev]);
                setAltInput("");
            }
        } catch {
            setError("Upload request failed");
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    };

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                zIndex: 2000,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
            }}
        >
            <div
                style={{
                    background: "#fff",
                    borderRadius: 16,
                    maxWidth: 880,
                    width: "100%",
                    maxHeight: "88vh",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                }}
            >
                <div style={{ padding: "16px 22px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Select or Upload Image</h3>
                    <button type="button" onClick={onClose} className={styles.btnSecondary}>Close</button>
                </div>

                <div style={{ padding: 20, overflowY: "auto", flex: 1 }}>
                    {!storageConfigured && (
                        <div className={styles.noticeWarn}>
                            <strong>Upload Storage Not Configured:</strong> Set{" "}
                            <code>{missingVars.join(", ")}</code> in your server environment variables to enable direct file uploads.
                            You can still select previously saved images or paste an image URL in the field.
                        </div>
                    )}

                    {error && (
                        <div style={{ background: "#fff1f0", color: "#c0392b", padding: "10px 14px", borderRadius: 10, marginBottom: 14, fontSize: 13 }}>
                            {error}
                        </div>
                    )}

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16, alignItems: "center" }}>
                        <input
                            type="text"
                            className={styles.fieldInput}
                            style={{ flex: 1, minWidth: 180 }}
                            placeholder="Search images by filename or alt text..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && loadAssets(search)}
                        />
                        <button type="button" onClick={() => loadAssets(search)} className={styles.btnSecondary}>Search</button>
                        {storageConfigured && (
                            <>
                                <input
                                    type="text"
                                    className={styles.fieldInput}
                                    style={{ width: 190 }}
                                    placeholder="Alt text for new upload..."
                                    value={altInput}
                                    onChange={(e) => setAltInput(e.target.value)}
                                />
                                <label className={styles.btnPrimary} style={{ cursor: uploading ? "wait" : "pointer" }}>
                                    {uploading ? "Uploading..." : "+ Upload Image"}
                                    <input type="file" accept="image/*" onChange={handleUpload} style={{ display: "none" }} disabled={uploading} />
                                </label>
                            </>
                        )}
                    </div>

                    {loading ? (
                        <p style={{ color: "#666" }}>Loading images...</p>
                    ) : assets.length === 0 ? (
                        <p style={{ color: "#666" }}>No images in Media Library yet.</p>
                    ) : (
                        <div className={styles.mediaGrid}>
                            {assets.map((asset) => (
                                <div key={asset.id} className={styles.mediaCard}>
                                    <div className={styles.mediaThumbWrap}>
                                        <img src={asset.url} alt={asset.altText || asset.fileName} />
                                    </div>
                                    <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                                        <div style={{ fontSize: 12, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                            {asset.fileName}
                                        </div>
                                        <button
                                            type="button"
                                            className={styles.btnPrimary}
                                            style={{ width: "100%", justifyContent: "center", padding: "7px 12px", fontSize: 12 }}
                                            onClick={() => {
                                                onSelect({ url: asset.url, altText: asset.altText || "" });
                                                onClose();
                                            }}
                                        >
                                            Use Image
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
