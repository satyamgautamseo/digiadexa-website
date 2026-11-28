import styles from "./ai-seo.module.css";

const GoogleGIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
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

const GeminiIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B72CB" />
                <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
        </defs>
        <path
            d="M12 2C12.3 7.4 16.6 11.7 22 12C16.6 12.3 12.3 16.6 12 22C11.7 16.6 7.4 12.3 2 12C7.4 11.7 11.7 7.4 12 2Z"
            fill="url(#geminiGrad)"
        />
    </svg>
);

const ChatGptIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9A4.49 4.49 0 0 1 4.7 5.93V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4 14.03A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.7 8.1v-5.68a.79.79 0 0 0-.38-.68Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08L8.7 5.46a.79.79 0 0 0-.39.68v6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z"
            fill="#10a37f"
        />
    </svg>
);

const PerplexityIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 2V22M12 2L6.5 7.5H12M12 2L17.5 7.5H12M4.5 7.5V16.5H12M19.5 7.5V16.5H12M4.5 7.5L12 13L19.5 7.5M12 13L6.5 18.5V16.5M12 13L17.5 18.5V16.5"
            stroke="#20808D"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const AiSeoHeroVisual = () => {
    return (
        <div
            className={styles.dashboardStage}
            aria-label="Illustrative Google AI Overview and AI search platforms preview"
        >
            <div className={styles.browserFrame}>
                <div className={styles.browserBar}>
                    <div className={styles.browserDots} aria-hidden="true">
                        <span className={styles.dotRed} />
                        <span className={styles.dotYellow} />
                        <span className={styles.dotGreen} />
                    </div>
                    <div className={styles.browserUrl}>
                        <GoogleGIcon />
                        <span>google.com / search</span>
                    </div>
                    <span className={styles.browserBadge}>
                        <i className="ri-sparkling-line" aria-hidden="true" /> AI Overview
                    </span>
                </div>

                <div className={styles.browserBody}>
                    {/* Google AI Overview Style Card */}
                    <div className={styles.aiOverviewCard}>
                        <div className={styles.aiOverviewHeader}>
                            <div className={styles.aiOverviewBrand}>
                                <GeminiIcon size={18} />
                                <span>AI Overview</span>
                            </div>
                            <span className={styles.aiOverviewAudio} aria-hidden="true">
                                <i className="ri-volume-up-line" />
                            </span>
                        </div>

                        <div className={styles.aiOverviewQueryRow}>
                            <span className={styles.aiOverviewTerm}>AI SEO</span>
                            <span className={styles.aiOverviewSubtext}>Search &amp; Answer Visibility</span>
                        </div>

                        <p className={styles.aiOverviewCopy}>
                            <strong>AI SEO</strong> focuses on{" "}
                            <span className={styles.aiHighlight}>clear entity data and structured content</span>{" "}
                            so search engines and AI assistants can accurately understand your services and surface helpful answers.
                            <span className={styles.aiSourcePill}>
                                <GoogleGIcon />
                                <span>digiadexa.com +2</span>
                            </span>
                        </p>

                        <div className={styles.aiOverviewSectionTitle}>Key Signals AI Systems Look For</div>
                        <ul className={styles.aiOverviewList}>
                            <li>
                                <strong>Structured Data &amp; Entities:</strong> Clear Organization, Service, and FAQ schema for machine readability.
                            </li>
                            <li>
                                <strong>Direct, Helpful Content:</strong> Well-organized answers aligned with real buyer questions.
                            </li>
                        </ul>

                        <div className={styles.aiShowMoreBtn} aria-hidden="true">
                            <span>Show more</span>
                            <i className="ri-arrow-down-s-line" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating AI Platform Cards (Gemini, ChatGPT, Perplexity) */}
            <div className={styles.floatingCardsRow}>
                <div className={styles.floatingCard}>
                    <div className={styles.platformLogosGroup} aria-hidden="true">
                        <span className={styles.platformIconBadge} title="Google Gemini">
                            <GeminiIcon size={17} />
                        </span>
                        <span className={styles.platformIconBadge} title="ChatGPT">
                            <ChatGptIcon size={17} />
                        </span>
                        <span className={styles.platformIconBadge} title="Perplexity">
                            <PerplexityIcon size={17} />
                        </span>
                    </div>
                    <div>
                        <div className={styles.floatingCardTitle}>Gemini · ChatGPT · Perplexity</div>
                        <div className={styles.floatingCardSub}>Built for AI answer discovery</div>
                    </div>
                </div>

                <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                    <div className={styles.floatingCardIcon}>
                        <GoogleGIcon />
                    </div>
                    <div>
                        <div className={styles.floatingCardTitle}>Google AI Overview</div>
                        <div className={styles.floatingCardSub}>Search + structured clarity</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AiSeoHeroVisual;
