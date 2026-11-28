'use client'
import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/sanitize";
import styles from "./blog.module.css";

interface ArticleTocProps {
    headings: TocHeading[];
    variant: "desktop" | "mobile";
}

export default function ArticleToc({ headings, variant }: ArticleTocProps) {
    const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");

    useEffect(() => {
        if (headings.length < 2) return;

        const elements = headings
            .map((h) => document.getElementById(h.id))
            .filter((el): el is HTMLElement => Boolean(el));

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length > 0 && visible[0].target.id) {
                    setActiveId(visible[0].target.id);
                }
            },
            {
                rootMargin: "-110px 0px -65% 0px",
                threshold: 0.1,
            }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [headings]);

    // If article has too few headings, show only the enquiry card
    if (headings.length < 2) return null;

    const list = (
        <ul className={styles.tocList}>
            {headings.map((h) => {
                const isActive = activeId === h.id;
                return (
                    <li key={h.id}>
                        <a
                            href={`#${h.id}`}
                            className={`${styles.tocLink} ${h.level === 3 ? styles.tocLevel3 : ""} ${
                                isActive ? styles.tocLinkActive : ""
                            }`}
                            onClick={() => setActiveId(h.id)}
                        >
                            {h.text}
                        </a>
                    </li>
                );
            })}
        </ul>
    );

    if (variant === "mobile") {
        return (
            <details className={styles.mobileTocDetails}>
                <summary className={styles.mobileTocSummary}>
                    <span>
                        <i className="ri-list-check-2" aria-hidden="true" style={{ marginRight: 8, color: "#e06a1b" }} />
                        On this page ({headings.length})
                    </span>
                    <i className="ri-arrow-down-s-line" aria-hidden="true" />
                </summary>
                <div style={{ paddingTop: 12 }}>{list}</div>
            </details>
        );
    }

    return (
        <div className={styles.sidebarCard}>
            <h2 className={styles.sidebarHeading}>On this page</h2>
            {list}
        </div>
    );
}
