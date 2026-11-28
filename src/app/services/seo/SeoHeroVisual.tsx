import styles from "./seo.module.css";

const GoogleGIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
        />
        <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
        />
        <path
            fill="#FBBC05"
            d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
        />
        <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
        />
    </svg>
);

const SeoHeroVisual = () => {
    return (
        <div className={styles.dashboardStage} aria-label="Illustrative Google SEO and organic traffic dashboard preview">
            <div className={styles.browserFrame}>
                <div className={styles.browserBar}>
                    <div className={styles.browserDots} aria-hidden="true">
                        <span className={styles.dotRed} />
                        <span className={styles.dotYellow} />
                        <span className={styles.dotGreen} />
                    </div>
                    <div className={styles.browserUrl}>
                        <GoogleGIcon />
                        <span>google.com / search-visibility</span>
                    </div>
                    <span className={styles.browserBadge}>
                        <i className="ri-search-eye-line" aria-hidden="true" /> SEO
                    </span>
                </div>

                <div className={styles.browserBody}>
                    <div className={styles.dashSidePanel}>
                        <div className={styles.dashChartHeader}>
                            <span className={styles.dashChartLabel}>
                                <i className="ri-line-chart-line" aria-hidden="true" /> Organic Traffic
                            </span>
                            <span className={styles.dashStatusPill}>
                                <GoogleGIcon /> Google Search
                            </span>
                        </div>
                        <div className={styles.dashChartTitle}>Steady Organic Visibility</div>

                        <svg
                            className={styles.dashCurveSvg}
                            viewBox="0 0 280 92"
                            fill="none"
                            role="img"
                            aria-label="Illustrative upward organic search visibility trend line"
                        >
                            <defs>
                                <linearGradient id="seoCurveFill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#ff4f01" stopOpacity="0.22" />
                                    <stop offset="100%" stopColor="#ff4f01" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M8 76 C56 72, 82 58, 124 52 C164 46, 198 30, 272 14 L272 88 L8 88 Z"
                                fill="url(#seoCurveFill)"
                            />
                            <path
                                d="M8 76 C56 72, 82 58, 124 52 C164 46, 198 30, 272 14"
                                stroke="#ff4f01"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                            <circle cx="272" cy="14" r="4.5" fill="#101010" stroke="#ff4f01" strokeWidth="2.5" />
                        </svg>

                        <div className={styles.dashPillsRow}>
                            <span className={styles.dashTopicPill}>
                                <i className="ri-settings-4-line" aria-hidden="true" /> Technical SEO
                            </span>
                            <span className={styles.dashTopicPill}>
                                <i className="ri-key-2-line" aria-hidden="true" /> Keyword Intent
                            </span>
                            <span className={styles.dashTopicPill}>
                                <i className="ri-links-line" aria-hidden="true" /> Authority
                            </span>
                        </div>
                    </div>

                    <div className={styles.dashMainPanel}>
                        <div className={styles.dashChecklist}>
                            <div className={styles.dashCheckItem}>
                                <i className="ri-checkbox-circle-line" aria-hidden="true" />
                                <span>Crawl &amp; Index Audit</span>
                            </div>
                            <div className={styles.dashCheckItem}>
                                <i className="ri-checkbox-circle-line" aria-hidden="true" />
                                <span>Topic Cluster Mapping</span>
                            </div>
                            <div className={styles.dashCheckItem}>
                                <i className="ri-checkbox-circle-line" aria-hidden="true" />
                                <span>On-Page Optimization</span>
                            </div>
                            <div className={styles.dashCheckItem}>
                                <i className="ri-checkbox-circle-line" aria-hidden="true" />
                                <span>Monthly KPI Reporting</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.floatingCardsRow}>
                <div className={styles.floatingCard}>
                    <div className={styles.floatingCardIcon}>
                        <GoogleGIcon />
                    </div>
                    <div>
                        <div className={styles.floatingCardTitle}>Google SEO</div>
                        <div className={styles.floatingCardSub}>Search-intent visibility</div>
                    </div>
                </div>

                <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                    <div className={styles.floatingCardIcon}>
                        <i className="ri-user-follow-line" aria-hidden="true" />
                    </div>
                    <div>
                        <div className={styles.floatingCardTitle}>Organic Traffic</div>
                        <div className={styles.floatingCardSub}>Qualified search visitors</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeoHeroVisual;
