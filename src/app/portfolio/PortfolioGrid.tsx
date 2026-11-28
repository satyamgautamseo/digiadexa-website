'use client'
import { useState } from "react";
import Link from "next/link";
import {
    portfolioCategories,
    portfolioConceptDemos,
} from "@/utils/portfolioData";
import styles from "@/components/pages/innerPages.module.css";

export interface PublishedPortfolioCard {
    slug: string;
    title: string;
    category: string;
    shortDescription: string | null;
    coverImage: string | null;
    coverImageAlt: string | null;
    serviceType: string | null;
    industry: string | null;
    tags: string | null;
}

const PortfolioGrid = ({ dbProjects = [] }: { dbProjects?: PublishedPortfolioCard[] }) => {
    const [activeCategory, setActiveCategory] = useState<string>("All");

    const dynamicCategories = Array.from(
        new Set([...portfolioCategories, ...dbProjects.map((p) => p.category).filter(Boolean)])
    );

    const filteredDb =
        activeCategory === "All"
            ? dbProjects
            : dbProjects.filter((item) => item.category === activeCategory);

    const filteredDemos =
        activeCategory === "All"
            ? portfolioConceptDemos
            : portfolioConceptDemos.filter((item) => item.category === activeCategory);

    return (
        <>
            {/* Mobile-Friendly Category Filter Bar */}
            <div className={styles.filterBar} role="group" aria-label="Filter portfolio by category">
                {dynamicCategories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={isActive}
                            className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ""}`}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Published Client Projects from CMS */}
            {filteredDb.length > 0 && (
                <div className={styles.gridThree} style={{ marginBottom: filteredDemos.length > 0 ? 32 : 0 }}>
                    {filteredDb.map((proj) => (
                        <article key={proj.slug} className={styles.cardBox}>
                            {proj.coverImage ? (
                                <div style={{ marginBottom: 14, borderRadius: 12, overflow: "hidden", height: 190, background: "#f2ece2" }}>
                                    <img
                                        src={proj.coverImage}
                                        alt={proj.coverImageAlt || proj.title}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                </div>
                            ) : (
                                <div className={styles.conceptVisualBox}>
                                    <div className={styles.cardIconBox} style={{ marginBottom: 0 }}>
                                        <i className="ri-folder-check-line" aria-hidden="true" />
                                    </div>
                                    <span className={styles.conceptBadge}>{proj.category}</span>
                                </div>
                            )}
                            <div style={{ fontSize: 12, fontWeight: 700, color: "#e06a1b", marginBottom: 6 }}>
                                {proj.category}{proj.industry ? ` · ${proj.industry}` : ""}
                            </div>
                            <h3>{proj.title}</h3>
                            {proj.shortDescription && <p>{proj.shortDescription}</p>}
                            {proj.serviceType && (
                                <div className={styles.deliverablesRow}>
                                    <span className={styles.deliverableTag}>{proj.serviceType}</span>
                                </div>
                            )}
                            <Link href={`/portfolio/${proj.slug}`} className={styles.cardFooterLink}>
                                View Project Details <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            </Link>
                        </article>
                    ))}
                </div>
            )}

            {/* Clearly Labelled Concept Demos */}
            {filteredDemos.length > 0 && (
                <div className={styles.gridThree}>
                    {filteredDemos.map((item) => (
                        <article key={item.slug} className={styles.cardBox}>
                            <div className={styles.conceptVisualBox}>
                                <div className={styles.cardIconBox} style={{ marginBottom: 0 }}>
                                    <i className={item.icon} aria-hidden="true" />
                                </div>
                                <span className={styles.conceptBadge}>{item.badge}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.summary}</p>

                            <div className={styles.deliverablesRow}>
                                {item.deliverables.map((del) => (
                                    <span key={del} className={styles.deliverableTag}>
                                        {del}
                                    </span>
                                ))}
                            </div>

                            <Link href={`/portfolio/${item.slug}`} className={styles.cardFooterLink}>
                                View Concept Breakdown <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </>
    );
};

export default PortfolioGrid;
