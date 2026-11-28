'use client'
import { useState } from "react";
import SeoFieldsSection, { SeoFormState } from "./SeoFieldsSection";
import styles from "./admin.module.css";

interface HomeSectionConfig {
    key: string;
    label: string;
    visible: boolean;
    order: number;
    heading: string;
    subheading: string;
    ctaLabel: string;
    ctaLink: string;
}

interface PageRecord {
    pageKey: string;
    pageTitle: string;
    sections: string | null;
    seoTitle: string | null;
    metaDescription: string | null;
    canonicalUrl: string | null;
    ogTitle: string | null;
    ogDescription: string | null;
    ogImage: string | null;
    ogImageAlt: string | null;
    noIndex: boolean;
    noFollow: boolean;
}

const DEFAULT_HOME_SECTIONS: HomeSectionConfig[] = [
    { key: "hero", label: "Hero Section", visible: true, order: 1, heading: "Digital Marketing That Drives Real Results.", subheading: "From stunning websites to high-converting campaigns — Digiadexa helps brands grow online with strategy, creativity and data.", ctaLabel: "Get a Free Consultation", ctaLink: "#contact" },
    { key: "partners", label: "Client Logos Strip", visible: true, order: 2, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "about", label: "About Section", visible: true, order: 3, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "services", label: "Services Overview", visible: true, order: 4, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "process", label: "Working Process", visible: true, order: 5, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "reviews", label: "Reviews", visible: true, order: 6, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "whyChoose", label: "Why Choose Us", visible: true, order: 7, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "contact", label: "Contact Form Section", visible: true, order: 8, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
    { key: "faqs", label: "FAQs Section", visible: true, order: 9, heading: "", subheading: "", ctaLabel: "", ctaLink: "" },
];

const PUBLIC_PAGES = [
    { key: "home", label: "Homepage", path: "/" },
    { key: "about", label: "About Page", path: "/about" },
    { key: "contact", label: "Contact Page", path: "/contact" },
    { key: "portfolio", label: "Portfolio Listing", path: "/portfolio" },
    { key: "blog", label: "Blog Listing", path: "/blog" },
    // Built-in service pages — SEO metadata editable from here
    { key: "services-seo", label: "Service: SEO", path: "/services/seo" },
    { key: "services-ai-seo", label: "Service: AI SEO", path: "/services/ai-seo" },
    { key: "services-local-seo", label: "Service: Local SEO", path: "/services/local-seo" },
    { key: "services-performance-marketing", label: "Service: Performance Marketing", path: "/services/performance-marketing" },
    { key: "services-social-media-marketing", label: "Service: Social Media Marketing", path: "/services/social-media-marketing" },
    { key: "services-graphic-design", label: "Service: Graphic Design", path: "/services/graphic-design" },
    { key: "services-website-development", label: "Service: Website Development", path: "/services/website-development" },
    { key: "services-software-development", label: "Service: Software Development", path: "/services/software-development" },
    { key: "services-app-development", label: "Service: App Development", path: "/services/app-development" },
];

export default function AdminContentClient({ initialPages }: { initialPages: PageRecord[] }) {
    const [tab, setTab] = useState<"homepage" | "pages">("homepage");
    const [selectedPageKey, setSelectedPageKey] = useState("about");

    const findPage = (key: string) => initialPages.find((p) => p.pageKey === key);

    const parseHomeSections = (): HomeSectionConfig[] => {
        const home = findPage("home");
        if (!home?.sections) return DEFAULT_HOME_SECTIONS;
        try {
            const parsed = JSON.parse(home.sections);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch {
            // fallback
        }
        return DEFAULT_HOME_SECTIONS;
    };

    const [homeSections, setHomeSections] = useState<HomeSectionConfig[]>(parseHomeSections);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const makeSeoState = (key: string): SeoFormState => {
        const p = findPage(key);
        return {
            seoTitle: p?.seoTitle || "",
            metaDescription: p?.metaDescription || "",
            canonicalUrl: p?.canonicalUrl || "",
            ogTitle: p?.ogTitle || "",
            ogDescription: p?.ogDescription || "",
            ogImage: p?.ogImage || "",
            ogImageAlt: p?.ogImageAlt || "",
            noIndex: p?.noIndex ?? false,
            noFollow: p?.noFollow ?? false,
        };
    };

    const [seoMap, setSeoMap] = useState<Record<string, SeoFormState>>(() => {
        const map: Record<string, SeoFormState> = {};
        for (const pg of PUBLIC_PAGES) map[pg.key] = makeSeoState(pg.key);
        return map;
    });

    const [pageTextMap, setPageTextMap] = useState<Record<string, { heroTitle: string; heroDescription: string }>>(() => {
        const map: Record<string, { heroTitle: string; heroDescription: string }> = {};
        for (const pg of PUBLIC_PAGES) {
            const existing = findPage(pg.key);
            let parsed = { heroTitle: "", heroDescription: "" };
            if (existing?.sections && pg.key !== "home") {
                try {
                    const obj = JSON.parse(existing.sections);
                    parsed = {
                        heroTitle: obj.heroTitle || "",
                        heroDescription: obj.heroDescription || "",
                    };
                } catch {
                    // ignore
                }
            }
            map[pg.key] = parsed;
        }
        return map;
    });

    const updateHomeSec = (idx: number, patch: Partial<HomeSectionConfig>) => {
        setHomeSections((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
    };

    const saveHomepage = async () => {
        setSaving(true);
        setMessage("");
        setError("");
        try {
            const res = await fetch("/api/admin/content", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    pageKey: "home",
                    pageTitle: "Homepage",
                    sections: homeSections,
                    ...seoMap.home,
                }),
            });
            if (!res.ok) throw new Error("Save failed");
            setMessage("Homepage sections and SEO saved.");
        } catch {
            setError("Failed to save homepage content.");
        } finally {
            setSaving(false);
        }
    };

    const savePublicPage = async () => {
        setSaving(true);
        setMessage("");
        setError("");
        const meta = PUBLIC_PAGES.find((p) => p.key === selectedPageKey);
        try {
            const res = await fetch("/api/admin/content", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    pageKey: selectedPageKey,
                    pageTitle: meta?.label || selectedPageKey,
                    sections: selectedPageKey === "home" ? homeSections : pageTextMap[selectedPageKey],
                    ...seoMap[selectedPageKey],
                }),
            });
            if (!res.ok) throw new Error("Save failed");
            setMessage(`${meta?.label || selectedPageKey} content and SEO saved.`);
        } catch {
            setError("Failed to save page content.");
        } finally {
            setSaving(false);
        }
    };

    const activeMeta = PUBLIC_PAGES.find((p) => p.key === selectedPageKey) || PUBLIC_PAGES[0];

    return (
        <div>
            <div className={styles.tabBar}>
                <button
                    type="button"
                    className={`${styles.tabBtn} ${tab === "homepage" ? styles.tabBtnActive : ""}`}
                    onClick={() => setTab("homepage")}
                >
                    Homepage Sections
                </button>
                <button
                    type="button"
                    className={`${styles.tabBtn} ${tab === "pages" ? styles.tabBtnActive : ""}`}
                    onClick={() => setTab("pages")}
                >
                    Public Pages &amp; SEO
                </button>
            </div>

            {message && (
                <div style={{ background: "#e6f7ee", color: "#16794c", padding: "12px 16px", borderRadius: 12, marginBottom: 16 }}>
                    {message}
                </div>
            )}
            {error && (
                <div style={{ background: "#fff1f0", color: "#c0392b", padding: "12px 16px", borderRadius: 12, marginBottom: 16 }}>
                    {error}
                </div>
            )}

            {tab === "homepage" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <div>
                                <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Homepage Sections</h2>
                                <p style={{ color: "#666", fontSize: 13, margin: "4px 0 0" }}>
                                    Manage section visibility, order, headings, and call-to-action labels while keeping Digiadexa&apos;s layout intact.
                                </p>
                            </div>
                            <button type="button" onClick={saveHomepage} disabled={saving} className={styles.btnPrimary}>
                                {saving ? "Saving..." : "Save Homepage"}
                            </button>
                        </div>

                        {homeSections.map((sec, idx) => (
                            <div key={sec.key} className={styles.faqCard}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
                                    <strong>{sec.label} ({sec.key})</strong>
                                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                                        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600 }}>
                                            <input
                                                type="checkbox"
                                                checked={sec.visible}
                                                onChange={(e) => updateHomeSec(idx, { visible: e.target.checked })}
                                            />
                                            Visible
                                        </label>
                                        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                                            Order:
                                            <input
                                                type="number"
                                                className={styles.fieldInput}
                                                style={{ width: 68, padding: "4px 8px" }}
                                                value={sec.order}
                                                onChange={(e) => updateHomeSec(idx, { order: Number(e.target.value) || 0 })}
                                            />
                                        </label>
                                    </div>
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                                    <input
                                        type="text"
                                        className={styles.fieldInput}
                                        value={sec.heading}
                                        onChange={(e) => updateHomeSec(idx, { heading: e.target.value })}
                                        placeholder="Section heading override (optional)"
                                    />
                                    <input
                                        type="text"
                                        className={styles.fieldInput}
                                        value={sec.subheading}
                                        onChange={(e) => updateHomeSec(idx, { subheading: e.target.value })}
                                        placeholder="Subheading / intro text override (optional)"
                                    />
                                </div>
                                {sec.key === "hero" && (
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
                                        <input
                                            type="text"
                                            className={styles.fieldInput}
                                            value={sec.ctaLabel}
                                            onChange={(e) => updateHomeSec(idx, { ctaLabel: e.target.value })}
                                            placeholder="Primary CTA Label"
                                        />
                                        <input
                                            type="text"
                                            className={styles.fieldInput}
                                            value={sec.ctaLink}
                                            onChange={(e) => updateHomeSec(idx, { ctaLink: e.target.value })}
                                            placeholder="Primary CTA Link"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <SeoFieldsSection
                        value={seoMap.home}
                        onChange={(next) => setSeoMap((prev) => ({ ...prev, home: next }))}
                        fallbackTitle="Digiadexa — Digital Marketing & Software Agency"
                        fallbackDescription="Digiadexa helps brands grow online with SEO, AI SEO, performance marketing, websites, custom software, and mobile apps."
                        fallbackPath="/"
                    />
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                            <div className={styles.fieldGroup} style={{ marginBottom: 0, minWidth: 260 }}>
                                <label className={styles.fieldLabel}>Select Public Page</label>
                                <select
                                    className={styles.fieldSelect}
                                    value={selectedPageKey}
                                    onChange={(e) => setSelectedPageKey(e.target.value)}
                                >
                                    {PUBLIC_PAGES.map((pg) => (
                                        <option key={pg.key} value={pg.key}>
                                            {pg.label} ({pg.path})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button type="button" onClick={savePublicPage} disabled={saving} className={styles.btnPrimary}>
                                {saving ? "Saving..." : `Save ${activeMeta.label}`}
                            </button>
                        </div>

                        {selectedPageKey !== "home" && (
                            <>
                                <div className={styles.fieldGroup}>
                                    <label className={styles.fieldLabel}>Hero Heading Override (optional)</label>
                                    <input
                                        type="text"
                                        className={styles.fieldInput}
                                        value={pageTextMap[selectedPageKey]?.heroTitle || ""}
                                        onChange={(e) =>
                                            setPageTextMap((prev) => ({
                                                ...prev,
                                                [selectedPageKey]: {
                                                    ...prev[selectedPageKey],
                                                    heroTitle: e.target.value,
                                                },
                                            }))
                                        }
                                        placeholder="Leave blank to keep existing page heading"
                                    />
                                </div>
                                <div className={styles.fieldGroup}>
                                    <label className={styles.fieldLabel}>Hero Description Override (optional)</label>
                                    <textarea
                                        className={styles.fieldTextarea}
                                        value={pageTextMap[selectedPageKey]?.heroDescription || ""}
                                        onChange={(e) =>
                                            setPageTextMap((prev) => ({
                                                ...prev,
                                                [selectedPageKey]: {
                                                    ...prev[selectedPageKey],
                                                    heroDescription: e.target.value,
                                                },
                                            }))
                                        }
                                        placeholder="Leave blank to keep existing page description"
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <SeoFieldsSection
                        value={seoMap[selectedPageKey]}
                        onChange={(next) => setSeoMap((prev) => ({ ...prev, [selectedPageKey]: next }))}
                        fallbackTitle={`${activeMeta.label} | Digiadexa`}
                        fallbackDescription={`Explore ${activeMeta.label} on Digiadexa.`}
                        fallbackPath={activeMeta.path}
                    />
                </div>
            )}
        </div>
    );
}
