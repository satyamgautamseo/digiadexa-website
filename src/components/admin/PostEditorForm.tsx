'use client'
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RichTextEditor from "./RichTextEditor";
import MediaPickerModal from "./MediaPickerModal";
import { slugify, wrapTablesForScroll, type FaqItem } from "@/lib/sanitize";
import blogStyles from "@/components/blog/blog.module.css";
import styles from "./admin.module.css";

export interface PostFormInitial {
    id?: number;
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    featuredImage: string;
    imageAlt: string;
    author: string;
    category: string;
    tags: string;
    status: "draft" | "published";
    publishedAt: string;
    seoTitle: string;
    metaDescription: string;
    canonicalUrl: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    noIndex: boolean;
    faqs: FaqItem[];
}

export default function PostEditorForm({ initial }: { initial?: PostFormInitial }) {
    const router = useRouter();
    const isEdit = Boolean(initial?.id);

    const [title, setTitle] = useState(initial?.title || "");
    const [slug, setSlug] = useState(initial?.slug || "");
    const [slugTouched, setSlugTouched] = useState(isEdit);
    const [excerpt, setExcerpt] = useState(initial?.excerpt || "");
    const [body, setBody] = useState(initial?.body || "");
    const [featuredImage, setFeaturedImage] = useState(initial?.featuredImage || "");
    const [imageAlt, setImageAlt] = useState(initial?.imageAlt || "");
    const [author, setAuthor] = useState(initial?.author || "Digiadexa");
    const [category, setCategory] = useState(initial?.category || "");
    const [tags, setTags] = useState(initial?.tags || "");
    const [status, setStatus] = useState<"draft" | "published">(initial?.status || "draft");
    const [publishedAt, setPublishedAt] = useState(initial?.publishedAt || "");
    const [seoTitle, setSeoTitle] = useState(initial?.seoTitle || "");
    const [metaDescription, setMetaDescription] = useState(initial?.metaDescription || "");
    const [canonicalUrl, setCanonicalUrl] = useState(initial?.canonicalUrl || "");
    const [ogTitle, setOgTitle] = useState(initial?.ogTitle || "");
    const [ogDescription, setOgDescription] = useState(initial?.ogDescription || "");
    const [ogImage, setOgImage] = useState(initial?.ogImage || "");
    const [noIndex, setNoIndex] = useState(initial?.noIndex || false);
    const [faqs, setFaqs] = useState<FaqItem[]>(initial?.faqs || []);

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [showPreview, setShowPreview] = useState(false);

    const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
    const [uploadingFeatured, setUploadingFeatured] = useState(false);
    const [featuredUploadError, setFeaturedUploadError] = useState("");

    const handleFeaturedUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setFeaturedUploadError("");
        setUploadingFeatured(true);
        try {
            const fd = new FormData();
            fd.append("file", file);
            if (imageAlt.trim()) fd.append("altText", imageAlt.trim());
            const res = await fetch("/api/admin/media", { method: "POST", body: fd });
            const data = await res.json();
            if (!res.ok) {
                setFeaturedUploadError(data?.error || "Failed to upload featured image.");
            } else if (data?.asset?.url) {
                setFeaturedImage(data.asset.url);
                if (!imageAlt.trim() && data.asset.altText) {
                    setImageAlt(data.asset.altText);
                }
            }
        } catch {
            setFeaturedUploadError("Network error while uploading image.");
        } finally {
            setUploadingFeatured(false);
            e.target.value = "";
        }
    };

    const handleTitleChange = (val: string) => {
        setTitle(val);
        if (!slugTouched) {
            setSlug(slugify(val));
        }
    };

    const addFaq = () => setFaqs([...faqs, { question: "", answer: "" }]);
    const updateFaq = (index: number, field: "question" | "answer", val: string) => {
        setFaqs(faqs.map((item, i) => (i === index ? { ...item, [field]: val } : item)));
    };
    const removeFaq = (index: number) => setFaqs(faqs.filter((_, i) => i !== index));
    const moveFaq = (index: number, dir: -1 | 1) => {
        const target = index + dir;
        if (target < 0 || target >= faqs.length) return;
        const copy = [...faqs];
        [copy[index], copy[target]] = [copy[target], copy[index]];
        setFaqs(copy);
    };

    const savePost = async (overrideStatus?: "draft" | "published") => {
        setError("");
        setNotice("");
        setSaving(true);
        const nextStatus = overrideStatus ?? status;
        try {
            const payload = {
                title,
                slug,
                excerpt,
                body,
                featuredImage,
                imageAlt,
                author,
                category,
                tags,
                status: nextStatus,
                publishedAt: publishedAt || null,
                seoTitle,
                metaDescription,
                canonicalUrl,
                ogTitle,
                ogDescription,
                ogImage,
                noIndex,
                faqs: faqs.filter((f) => f.question.trim() && f.answer.trim()),
            };

            const url = isEdit ? `/api/admin/posts/${initial!.id}` : "/api/admin/posts";
            const method = isEdit ? "PATCH" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                setError(data?.error || "Failed to save post.");
                setSaving(false);
                return;
            }

            setStatus(nextStatus);
            setNotice(isEdit ? "Post updated." : "Post created.");
            setSaving(false);

            if (!isEdit && data?.post?.id) {
                router.push(`/admin/posts/${data.post.id}/edit`);
            } else {
                router.refresh();
            }
        } catch {
            setError("Network error while saving post.");
            setSaving(false);
        }
    };

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>
                        {isEdit ? "Edit Blog Post" : "Create New Blog Post"}
                    </h1>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <Link href="/admin/posts" className={styles.btnSecondary}>← All Posts</Link>
                    <button type="button" onClick={() => setShowPreview(true)} className={styles.btnSecondary}>
                        Preview
                    </button>
                    {status === "published" && slug && (
                        <Link href={`/blog/${slug}`} target="_blank" className={styles.btnSecondary}>
                            View Live ↗
                        </Link>
                    )}
                    <button type="button" onClick={() => savePost("draft")} disabled={saving} className={styles.btnSecondary}>
                        Save Draft
                    </button>
                    <button type="button" onClick={() => savePost("published")} disabled={saving} className={styles.btnPrimary}>
                        {saving ? "Saving..." : status === "published" ? "Update Published" : "Publish Post"}
                    </button>
                </div>
            </div>

            {error && (
                <div className={styles.card} style={{ background: "#fff2f0", borderColor: "#f5c6cb", color: "#b72b1e", marginBottom: 16 }}>
                    <strong>Error:</strong> {error}
                </div>
            )}
            {notice && (
                <div className={styles.card} style={{ background: "#eefaf3", borderColor: "#b7e4c7", color: "#16794c", marginBottom: 16 }}>
                    {notice}
                </div>
            )}

            <div className={styles.formGrid}>
                {/* Left Column: Main Content & FAQs */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-title">Post Title *</label>
                            <input
                                id="post-title"
                                type="text"
                                className={styles.fieldInput}
                                value={title}
                                onChange={(e) => handleTitleChange(e.target.value)}
                                placeholder="Enter a clear, descriptive article title"
                                required
                            />
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-slug">URL Slug *</label>
                            <input
                                id="post-slug"
                                type="text"
                                className={styles.fieldInput}
                                value={slug}
                                onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }}
                                placeholder="unique-post-slug"
                                required
                            />
                            <small style={{ color: "#777", fontSize: 12 }}>Public URL: /blog/{slug || "your-slug"}</small>
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-excerpt">Excerpt</label>
                            <textarea
                                id="post-excerpt"
                                className={styles.fieldTextarea}
                                value={excerpt}
                                onChange={(e) => setExcerpt(e.target.value)}
                                placeholder="Short summary shown on /blog cards and at the top of the article"
                            />
                        </div>

                        <div className={styles.fieldGroup} style={{ marginBottom: 0 }}>
                            <label className={styles.fieldLabel}>Article Body</label>
                            <RichTextEditor value={body} onChange={setBody} />
                        </div>
                    </div>

                    {/* Repeatable FAQ Builder */}
                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <div>
                                <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Article FAQs</h2>
                                <p style={{ fontSize: 12.5, color: "#666", margin: "2px 0 0" }}>
                                    Shown visibly on the post and used to generate matching FAQPage JSON-LD schema.
                                </p>
                            </div>
                            <button type="button" onClick={addFaq} className={styles.btnSecondary}>+ Add FAQ</button>
                        </div>

                        {faqs.length === 0 ? (
                            <p style={{ fontSize: 13.5, color: "#777", margin: 0 }}>
                                No FAQs added. Add questions only if they are helpful for readers of this post.
                            </p>
                        ) : (
                            faqs.map((item, idx) => (
                                <div key={idx} className={styles.faqCard}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                        <strong style={{ fontSize: 13 }}>FAQ #{idx + 1}</strong>
                                        <div style={{ display: "flex", gap: 6 }}>
                                            <button type="button" onClick={() => moveFaq(idx, -1)} disabled={idx === 0} className={styles.toolbarBtn}>↑</button>
                                            <button type="button" onClick={() => moveFaq(idx, 1)} disabled={idx === faqs.length - 1} className={styles.toolbarBtn}>↓</button>
                                            <button type="button" onClick={() => removeFaq(idx)} className={styles.btnDanger}>Remove</button>
                                        </div>
                                    </div>
                                    <div className={styles.fieldGroup}>
                                        <input
                                            type="text"
                                            className={styles.fieldInput}
                                            value={item.question}
                                            onChange={(e) => updateFaq(idx, "question", e.target.value)}
                                            placeholder="Question"
                                        />
                                    </div>
                                    <div className={styles.fieldGroup} style={{ marginBottom: 0 }}>
                                        <textarea
                                            className={styles.fieldTextarea}
                                            value={item.answer}
                                            onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                                            placeholder="Answer"
                                        />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Right Column: Publishing, Media & SEO */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Publishing &amp; Details</h2>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-status">Status</label>
                            <select
                                id="post-status"
                                className={styles.fieldSelect}
                                value={status}
                                onChange={(e) => setStatus(e.target.value as "draft" | "published")}
                            >
                                <option value="draft">Draft (Private)</option>
                                <option value="published">Published (Public)</option>
                            </select>
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-date">Publish Date</label>
                            <input
                                id="post-date"
                                type="datetime-local"
                                className={styles.fieldInput}
                                value={publishedAt}
                                onChange={(e) => setPublishedAt(e.target.value)}
                            />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-author">Author</label>
                            <input
                                id="post-author"
                                type="text"
                                className={styles.fieldInput}
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                            />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-category">Category</label>
                            <input
                                id="post-category"
                                type="text"
                                className={styles.fieldInput}
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                placeholder="e.g. AI SEO, Performance Marketing"
                            />
                        </div>
                        <div className={styles.fieldGroup} style={{ marginBottom: 0 }}>
                            <label className={styles.fieldLabel} htmlFor="post-tags">Tags (comma-separated)</label>
                            <input
                                id="post-tags"
                                type="text"
                                className={styles.fieldInput}
                                value={tags}
                                onChange={(e) => setTags(e.target.value)}
                                placeholder="seo, technical-seo, nextjs"
                            />
                        </div>
                    </div>

                    <div className={styles.card}>
                        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Featured Image</h2>

                        {featuredUploadError && (
                            <div style={{ background: "#fff1f0", color: "#c0392b", padding: "8px 12px", borderRadius: 8, fontSize: 12.5, marginBottom: 12 }}>
                                {featuredUploadError}
                            </div>
                        )}

                        {featuredImage && (
                            <div style={{ marginBottom: 14 }}>
                                <img
                                    src={featuredImage}
                                    alt={imageAlt || title || "Featured preview"}
                                    style={{ width: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 10, border: "1px solid #e2ddd3", display: "block", marginBottom: 8 }}
                                />
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    <label className={styles.btnSecondary} style={{ cursor: uploadingFeatured ? "wait" : "pointer", fontSize: 12.5, padding: "6px 12px" }}>
                                        {uploadingFeatured ? "Uploading..." : "Replace Image"}
                                        <input type="file" accept="image/*" onChange={handleFeaturedUpload} style={{ display: "none" }} disabled={uploadingFeatured} />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setMediaPickerOpen(true)}
                                        className={styles.btnSecondary}
                                        style={{ fontSize: 12.5, padding: "6px 12px" }}
                                    >
                                        Media Library
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setFeaturedImage(""); setImageAlt(""); }}
                                        className={styles.btnDanger}
                                        style={{ fontSize: 12.5, padding: "6px 12px" }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        )}

                        {!featuredImage && (
                            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                                <label className={styles.btnPrimary} style={{ cursor: uploadingFeatured ? "wait" : "pointer", fontSize: 13, padding: "8px 14px" }}>
                                    {uploadingFeatured ? "Uploading..." : "Upload Image"}
                                    <input type="file" accept="image/*" onChange={handleFeaturedUpload} style={{ display: "none" }} disabled={uploadingFeatured} />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setMediaPickerOpen(true)}
                                    className={styles.btnSecondary}
                                    style={{ fontSize: 13, padding: "8px 14px" }}
                                >
                                    Choose from Media Library
                                </button>
                            </div>
                        )}

                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="post-img">Image URL (optional manual override)</label>
                            <input
                                id="post-img"
                                type="text"
                                className={styles.fieldInput}
                                value={featuredImage}
                                onChange={(e) => setFeaturedImage(e.target.value)}
                                placeholder="https://... or /images/..."
                            />
                        </div>
                        <div className={styles.fieldGroup} style={{ marginBottom: 0 }}>
                            <label className={styles.fieldLabel} htmlFor="post-alt">Image Alt Text</label>
                            <input
                                id="post-alt"
                                type="text"
                                className={styles.fieldInput}
                                value={imageAlt}
                                onChange={(e) => setImageAlt(e.target.value)}
                                placeholder="Describe the featured image"
                            />
                        </div>
                    </div>

                    <div className={styles.card}>
                        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>SEO &amp; Open Graph</h2>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="seo-title">SEO Title</label>
                            <input id="seo-title" type="text" className={styles.fieldInput} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="Defaults to post title" />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="seo-desc">Meta Description</label>
                            <textarea id="seo-desc" className={styles.fieldTextarea} value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} placeholder="Defaults to excerpt" />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="seo-canonical">Canonical URL</label>
                            <input id="seo-canonical" type="text" className={styles.fieldInput} value={canonicalUrl} onChange={(e) => setCanonicalUrl(e.target.value)} placeholder="Leave blank for /blog/[slug]" />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="og-title">Open Graph Title</label>
                            <input id="og-title" type="text" className={styles.fieldInput} value={ogTitle} onChange={(e) => setOgTitle(e.target.value)} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="og-desc">Open Graph Description</label>
                            <textarea id="og-desc" className={styles.fieldTextarea} value={ogDescription} onChange={(e) => setOgDescription(e.target.value)} />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel} htmlFor="og-img">Open Graph Image URL</label>
                            <input id="og-img" type="text" className={styles.fieldInput} value={ogImage} onChange={(e) => setOgImage(e.target.value)} placeholder="Defaults to featured image" />
                        </div>
                        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
                            <input type="checkbox" checked={noIndex} onChange={(e) => setNoIndex(e.target.checked)} />
                            Set robots noindex, nofollow
                        </label>
                    </div>
                </div>
            </div>

            {showPreview && (
                <div
                    role="dialog"
                    aria-modal="true"
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 100001,
                        background: "rgba(0,0,0,0.65)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: 20,
                    }}
                    onClick={(e) => { if (e.target === e.currentTarget) setShowPreview(false); }}
                >
                    <div style={{ background: "#fff", borderRadius: 18, maxWidth: 820, width: "100%", maxHeight: "88vh", overflowY: "auto", padding: 32 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                            <span className={styles.adminBadge}>Article Preview ({status})</span>
                            <button type="button" onClick={() => setShowPreview(false)} className={styles.btnSecondary}>Close Preview</button>
                        </div>
                        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 10 }}>{title || "Untitled Post"}</h1>
                        {excerpt && <p style={{ fontSize: 16, color: "#555", marginBottom: 18 }}>{excerpt}</p>}
                        {featuredImage && (
                            <img src={featuredImage} alt={imageAlt || title} style={{ width: "100%", maxHeight: 400, objectFit: "cover", borderRadius: 12, marginBottom: 20 }} />
                        )}
                        <div
                            className={blogStyles.articleBody}
                            dangerouslySetInnerHTML={{ __html: wrapTablesForScroll(body, blogStyles.tableScrollWrap) }}
                        />
                    </div>
                </div>
            )}

            <MediaPickerModal
                open={mediaPickerOpen}
                onClose={() => setMediaPickerOpen(false)}
                onSelect={({ url, altText }) => {
                    setFeaturedImage(url);
                    if (altText && !imageAlt.trim()) {
                        setImageAlt(altText);
                    }
                }}
            />
        </div>
    );
}
