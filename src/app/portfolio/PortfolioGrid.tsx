'use client'
import { useState } from "react";
import Link from "next/link";
import {
    portfolioCategories,
    portfolioConceptDemos,
    PortfolioCategory
} from "@/utils/portfolioData";
import styles from "@/components/pages/innerPages.module.css";

const PortfolioGrid = () => {
    const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

    const filteredItems =
        activeCategory === "All"
            ? portfolioConceptDemos
            : portfolioConceptDemos.filter((item) => item.category === activeCategory);

    return (
        <>
            {/* Mobile-Friendly Category Filter Bar */}
            <div className={styles.filterBar} role="group" aria-label="Filter concept demos by service category">
                {portfolioCategories.map((category) => {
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

            {/* Responsive Project Grid */}
            <div className={styles.gridThree}>
                {filteredItems.map((item) => (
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
        </>
    );
};

export default PortfolioGrid;
