import styles from "./servicePage.module.css";

/* 1. Performance Marketing Hero Visual */
export const PerformanceMarketingHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Illustrative Google Ads and Meta Ads campaign dashboard and creative preview"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-megaphone-line" aria-hidden="true" />
                    <span>ads-workspace / campaigns</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-bar-chart-grouped-line" aria-hidden="true" /> Paid Media
                </span>
            </div>

            <div className={styles.browserBody}>
                {/* Google Ads & Meta Ads Creative Previews */}
                <div className={styles.adPlatformsRow}>
                    <div className={styles.adPreviewCard}>
                        <div className={styles.adPreviewBadge}>
                            <i className="ri-google-fill" aria-hidden="true" />
                            <span>Google Ads · Search</span>
                        </div>
                        <div className={styles.adMockTitle}>Sponsored · Your Service Headline</div>
                        <div className={styles.adMockText}>
                            High-intent search copy aligned with your landing page and conversion goal.
                        </div>
                        <span className={styles.adMockCta}>Search Campaign</span>
                    </div>

                    <div className={styles.adPreviewCard}>
                        <div className={styles.adPreviewBadge}>
                            <i className="ri-meta-fill" aria-hidden="true" />
                            <span>Meta Ads · Social</span>
                        </div>
                        <div className={styles.adMockTitle}>Sponsored · Creative &amp; Offer</div>
                        <div className={styles.adMockText}>
                            Targeted feed and reel creatives built for lead generation or online sales.
                        </div>
                        <span className={styles.adMockCta}>Learn More</span>
                    </div>
                </div>

                {/* Campaign Elements */}
                <div className={styles.visualCard}>
                    <div className={styles.visualHeader}>
                        <span className={styles.visualTag}>
                            <i className="ri-focus-3-line" aria-hidden="true" /> Campaign Elements
                        </span>
                        <span className={styles.visualPill}>Conversion Tracking</span>
                    </div>
                    <div className={styles.checkGrid}>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Audience &amp; Keyword Setup</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Creative A/B Testing</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Pixel &amp; Tag Attribution</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Weekly Bid Optimization</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-google-fill" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Google Ads &amp; Meta Ads</div>
                    <div className={styles.floatingCardSub}>Search &amp; paid social</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-line-chart-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Lead &amp; Sales Tracking</div>
                    <div className={styles.floatingCardSub}>Clean conversion attribution</div>
                </div>
            </div>
        </div>
    </div>
);

/* 2. Local SEO Hero Visual (Google Maps, Apple Maps, Bing Maps) */
export const LocalSeoHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Stylized local search visual showing Google Maps, Apple Maps, and Bing Maps listing cards"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-map-pin-line" aria-hidden="true" />
                    <span>local-search / maps-listings</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-compass-3-line" aria-hidden="true" /> Local SEO
                </span>
            </div>

            <div className={styles.browserBody}>
                {/* Stylized Map Illustration */}
                <div className={styles.mapBox}>
                    <svg
                        width="100%"
                        height="96"
                        viewBox="0 0 360 96"
                        fill="none"
                        role="img"
                        aria-label="Stylized local map grid with business location pins"
                    >
                        <path d="M0 24 H360 M0 54 H360 M0 82 H360" stroke="#e4d8c8" strokeWidth="1.5" />
                        <path d="M58 0 V96 M142 0 V96 M228 0 V96 M304 0 V96" stroke="#e4d8c8" strokeWidth="1.5" />
                        <path d="M22 76 Q 112 36, 180 46 T 338 22" stroke="#ff4f01" strokeWidth="2.5" strokeDasharray="5 5" />
                        <circle cx="180" cy="46" r="24" fill="#ff4f01" fillOpacity="0.14" />
                        <circle cx="180" cy="46" r="10" fill="#ff4f01" />
                        <circle cx="180" cy="46" r="3.5" fill="#ffffff" />
                        <circle cx="92" cy="54" r="6" fill="#101010" />
                        <circle cx="272" cy="34" r="6" fill="#101010" />
                    </svg>
                </div>

                {/* 3 Map Platform Listing Cards */}
                <div className={styles.mapListingsGrid}>
                    <div className={styles.mapListingCard}>
                        <div className={styles.mapListingHead}>
                            <i className="ri-google-fill" aria-hidden="true" />
                            <span>Google Maps</span>
                        </div>
                        <div className={styles.mapListingMeta}>
                            <span><i className="ri-map-pin-2-fill" aria-hidden="true" /> Business Listing</span>
                            <span><i className="ri-time-line" aria-hidden="true" /> Hours &amp; Services</span>
                            <span><i className="ri-star-line" aria-hidden="true" /> Customer Reviews</span>
                        </div>
                    </div>

                    <div className={styles.mapListingCard}>
                        <div className={styles.mapListingHead}>
                            <i className="ri-apple-fill" aria-hidden="true" />
                            <span>Apple Maps</span>
                        </div>
                        <div className={styles.mapListingMeta}>
                            <span><i className="ri-map-pin-2-fill" aria-hidden="true" /> Place Card</span>
                            <span><i className="ri-direction-line" aria-hidden="true" /> Service Area</span>
                            <span><i className="ri-links-line" aria-hidden="true" /> Website Link</span>
                        </div>
                    </div>

                    <div className={styles.mapListingCard}>
                        <div className={styles.mapListingHead}>
                            <i className="ri-map-pin-2-fill" aria-hidden="true" />
                            <span>Bing Maps</span>
                        </div>
                        <div className={styles.mapListingMeta}>
                            <span><i className="ri-store-2-line" aria-hidden="true" /> Local Directory</span>
                            <span><i className="ri-phone-line" aria-hidden="true" /> NAP Consistency</span>
                            <span><i className="ri-price-tag-3-line" aria-hidden="true" /> Category Tags</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-map-pin-2-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Maps &amp; Local Listings</div>
                    <div className={styles.floatingCardSub}>Google, Apple &amp; Bing Maps</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-compass-3-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Service-Area Pages</div>
                    <div className={styles.floatingCardSub}>Consistent local signals</div>
                </div>
            </div>
        </div>
    </div>
);

/* 3. Website Development Hero Visual */
export const WebsiteDevelopmentHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Illustrative website preview with WordPress, PHP, Laravel, Next.js, and React.js technology badges"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-global-line" aria-hidden="true" />
                    <span>yourbusiness.com</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-macbook-line" aria-hidden="true" /> Web Preview
                </span>
            </div>

            <div className={styles.browserBody}>
                {/* Website Preview Mockup */}
                <div className={styles.webPreviewCanvas}>
                    <div className={styles.webMockNav}>
                        <span className={styles.webMockBrand}>YourBrand</span>
                        <div className={styles.webMockLinks} aria-hidden="true">
                            <span>Services</span>
                            <span>About</span>
                            <span>Contact</span>
                        </div>
                    </div>
                    <div className={styles.webMockHero}>
                        <div>
                            <div className={styles.visualTitle} style={{ marginBottom: "4px" }}>
                                Modern, Conversion-Ready Website
                            </div>
                            <div className={styles.visualSub} style={{ marginBottom: 0 }}>
                                Responsive UX, fast page loads, CMS control, and seamless form &amp; CRM integrations.
                            </div>
                        </div>
                    </div>
                    <div className={styles.webMockBlocks} aria-hidden="true">
                        <div className={styles.webMockBlock}>Responsive UX</div>
                        <div className={styles.webMockBlock}>Flexible CMS</div>
                        <div className={styles.webMockBlock}>Integrations</div>
                    </div>
                </div>

                {/* Technology Badges */}
                <div className={styles.visualCardWhite}>
                    <div className={styles.visualHeader}>
                        <span className={styles.visualTag}>
                            <i className="ri-code-s-slash-line" aria-hidden="true" /> Supported Web Technologies
                        </span>
                    </div>
                    <div className={styles.pillsRow} style={{ marginTop: 0 }}>
                        <span className={styles.techBadge}>
                            <i className="ri-wordpress-fill" aria-hidden="true" /> WordPress
                        </span>
                        <span className={styles.techBadge}>PHP</span>
                        <span className={styles.techBadge}>Laravel</span>
                        <span className={styles.techBadge}>Next.js</span>
                        <span className={styles.techBadge}>
                            <i className="ri-reactjs-line" aria-hidden="true" /> React.js
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-layout-4-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Custom Web &amp; CMS</div>
                    <div className={styles.floatingCardSub}>Built for speed &amp; clarity</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-rocket-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Launch &amp; Support</div>
                    <div className={styles.floatingCardSub}>Desktop, tablet &amp; mobile</div>
                </div>
            </div>
        </div>
    </div>
);

/* 4. Social Media Marketing Hero Visual */
export const SocialMediaHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Illustrative social media content calendar with Instagram, Facebook, X, and LinkedIn"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-calendar-schedule-line" aria-hidden="true" />
                    <span>social-studio / content-calendar</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-share-line" aria-hidden="true" /> Social Media
                </span>
            </div>

            <div className={styles.browserBody}>
                <div className={styles.visualCard}>
                    <div className={styles.visualHeader}>
                        <span className={styles.visualTag}>
                            <i className="ri-calendar-check-line" aria-hidden="true" /> Weekly Content Calendar
                        </span>
                        <span className={styles.visualPill}>Planned &amp; Approved</span>
                    </div>
                    <div className={styles.calendarGrid}>
                        <div className={styles.calendarDay}>
                            <div className={styles.calendarDayLabel}>Mon</div>
                            <div className={styles.calendarSlot}>Carousel</div>
                        </div>
                        <div className={styles.calendarDay}>
                            <div className={styles.calendarDayLabel}>Tue</div>
                            <div className={`${styles.calendarSlot} ${styles.calendarSlotDark}`}>Reel</div>
                        </div>
                        <div className={styles.calendarDay}>
                            <div className={styles.calendarDayLabel}>Wed</div>
                            <div className={styles.calendarSlot}>Post</div>
                        </div>
                        <div className={styles.calendarDay}>
                            <div className={styles.calendarDayLabel}>Thu</div>
                            <div className={`${styles.calendarSlot} ${styles.calendarSlotDark}`}>Thread</div>
                        </div>
                        <div className={styles.calendarDay}>
                            <div className={styles.calendarDayLabel}>Fri</div>
                            <div className={styles.calendarSlot}>Article</div>
                        </div>
                    </div>
                </div>

                {/* 4 Platforms Clearly Shown */}
                <div className={styles.visualCardWhite}>
                    <div className={styles.visualHeader}>
                        <span className={styles.visualTag}>
                            <i className="ri-chat-3-line" aria-hidden="true" /> Core Social Channels
                        </span>
                    </div>
                    <div className={styles.pillsRow} style={{ marginTop: 0 }}>
                        <span className={styles.techBadge}>
                            <i className="ri-instagram-line" aria-hidden="true" /> Instagram
                        </span>
                        <span className={styles.techBadge}>
                            <i className="ri-facebook-circle-fill" aria-hidden="true" /> Facebook
                        </span>
                        <span className={styles.techBadge}>
                            <i className="ri-twitter-x-line" aria-hidden="true" /> X (Twitter)
                        </span>
                        <span className={styles.techBadge}>
                            <i className="ri-linkedin-box-fill" aria-hidden="true" /> LinkedIn
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-clapperboard-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Content &amp; Publishing</div>
                    <div className={styles.floatingCardSub}>Reels, graphics &amp; copy</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-team-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Community &amp; Reports</div>
                    <div className={styles.floatingCardSub}>Consistent brand voice</div>
                </div>
            </div>
        </div>
    </div>
);

/* 5. Software Development Hero Visual (Portal + Workflow + API + Database, no invented stack logos) */
export const SoftwareDevelopmentHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Illustrative custom software business portal connected to workflow, API, and database elements"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-terminal-box-line" aria-hidden="true" />
                    <span>portal.yourbusiness.com</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-dashboard-line" aria-hidden="true" /> Business Portal
                </span>
            </div>

            <div className={styles.browserBody}>
                <div className={styles.portalShell}>
                    <div className={styles.portalSidebar} aria-hidden="true">
                        <div className={`${styles.portalNavItem} ${styles.portalNavActive}`}>
                            <i className="ri-dashboard-3-line" /> Overview
                        </div>
                        <div className={styles.portalNavItem}>
                            <i className="ri-flow-chart" /> Workflows
                        </div>
                        <div className={styles.portalNavItem}>
                            <i className="ri-user-settings-line" /> Clients
                        </div>
                        <div className={styles.portalNavItem}>
                            <i className="ri-database-2-line" /> Records
                        </div>
                    </div>

                    <div className={styles.visualCard} style={{ margin: 0, padding: "14px" }}>
                        <div className={styles.visualHeader}>
                            <span className={styles.visualTag}>
                                <i className="ri-flow-chart" aria-hidden="true" /> Connected System
                            </span>
                            <span className={styles.visualPill}>Role-Based</span>
                        </div>
                        <div className={styles.workflowRow}>
                            <div className={styles.workflowNode}>
                                <i className="ri-git-branch-line" aria-hidden="true" />
                                <span>Workflow</span>
                            </div>
                            <i className={`ri-arrow-right-line ${styles.workflowArrow}`} aria-hidden="true" />
                            <div className={styles.workflowNode}>
                                <i className="ri-plug-line" aria-hidden="true" />
                                <span>API Layer</span>
                            </div>
                            <i className={`ri-arrow-right-line ${styles.workflowArrow}`} aria-hidden="true" />
                            <div className={styles.workflowNode}>
                                <i className="ri-database-2-line" aria-hidden="true" />
                                <span>Database</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.visualCardWhite}>
                    <div className={styles.checkGrid}>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Custom Web Portals</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Workflow Automation</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Third-Party API Sync</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Ongoing Maintenance</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-settings-5-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Custom Business Tools</div>
                    <div className={styles.floatingCardSub}>Built for your exact workflow</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-shield-keyhole-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>API &amp; Database Ready</div>
                    <div className={styles.floatingCardSub}>Tested, secure &amp; supported</div>
                </div>
            </div>
        </div>
    </div>
);

/* 6. App Development Hero Visual (Realistic iOS & Android phone mockups, no Flutter/RN logos) */
export const AppDevelopmentHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Illustrative iOS and Android mobile app screens in phone mockups"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-smartphone-line" aria-hidden="true" />
                    <span>mobile-app / product-ui</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-apps-2-line" aria-hidden="true" /> iOS &amp; Android
                </span>
            </div>

            <div className={styles.browserBody}>
                <div className={styles.dualPhonesGrid}>
                    {/* Phone 1: iOS App Screen */}
                    <div className={styles.phoneMockup} aria-label="iOS mobile app screen preview">
                        <div className={styles.phoneScreen}>
                            <div className={styles.phoneNotch} />
                            <div className={styles.phoneHeaderBar}>
                                <span>My Account</span>
                                <span className={styles.phonePlatformPill}>
                                    <i className="ri-apple-fill" aria-hidden="true" /> iOS
                                </span>
                            </div>
                            <div className={styles.phoneAppCard}>
                                <i className="ri-calendar-check-line" aria-hidden="true" />
                                <span>Book Appointment</span>
                            </div>
                            <div className={styles.phoneAppCard}>
                                <i className="ri-shopping-bag-3-line" aria-hidden="true" />
                                <span>Active Orders</span>
                            </div>
                            <div className={styles.phoneTabBar} aria-hidden="true">
                                <i className="ri-home-5-line" />
                                <i className="ri-search-line" />
                                <i className="ri-user-line" />
                            </div>
                        </div>
                    </div>

                    {/* Phone 2: Android App Screen */}
                    <div className={styles.phoneMockup} aria-label="Android mobile app screen preview">
                        <div className={styles.phoneScreen}>
                            <div className={styles.phoneNotch} />
                            <div className={styles.phoneHeaderBar}>
                                <span>Notifications</span>
                                <span className={styles.phonePlatformPill}>
                                    <i className="ri-android-fill" aria-hidden="true" /> Android
                                </span>
                            </div>
                            <div className={styles.phoneAppCard}>
                                <i className="ri-notification-3-line" aria-hidden="true" />
                                <span>Order Status Alerts</span>
                            </div>
                            <div className={styles.phoneAppCard}>
                                <i className="ri-customer-service-2-line" aria-hidden="true" />
                                <span>In-App Support</span>
                            </div>
                            <div className={styles.phoneTabBar} aria-hidden="true">
                                <i className="ri-home-5-line" />
                                <i className="ri-compass-3-line" />
                                <i className="ri-settings-3-line" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-apple-fill" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>iOS &amp; Android Apps</div>
                    <div className={styles.floatingCardSub}>Clean, intuitive mobile UX</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-store-3-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>QA, Release &amp; Support</div>
                    <div className={styles.floatingCardSub}>App Store &amp; Play Store</div>
                </div>
            </div>
        </div>
    </div>
);

/* 7. Graphic Design Hero Visual */
export const GraphicDesignHeroVisual = () => (
    <div
        className={styles.dashboardStage}
        aria-label="Illustrative graphic design workspace showing brand identity, social media creatives, and ad designs"
    >
        <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                </div>
                <div className={styles.browserUrl}>
                    <i className="ri-palette-line" aria-hidden="true" />
                    <span>brand-studio / creative-system</span>
                </div>
                <span className={styles.browserBadge}>
                    <i className="ri-pen-nib-line" aria-hidden="true" /> Brand &amp; Visuals
                </span>
            </div>

            <div className={styles.browserBody}>
                {/* Brand Identity & Social/Ad Creative Previews */}
                <div className={styles.adPlatformsRow}>
                    <div className={styles.adPreviewCard}>
                        <div className={styles.adPreviewBadge}>
                            <i className="ri-pen-nib-line" aria-hidden="true" />
                            <span>Brand Identity</span>
                        </div>
                        <div className={styles.adMockTitle}>Logo, Type &amp; Color System</div>
                        <div className={styles.adMockText}>
                            Consistent visual guidelines, primary marks, and palette tokens for digital &amp; print.
                        </div>
                        <span className={styles.adMockCta}>Brand Guidelines</span>
                    </div>

                    <div className={styles.adPreviewCard}>
                        <div className={styles.adPreviewBadge}>
                            <i className="ri-advertisement-line" aria-hidden="true" />
                            <span>Social &amp; Ad Creatives</span>
                        </div>
                        <div className={styles.adMockTitle}>Campaign &amp; Feed Layouts</div>
                        <div className={styles.adMockText}>
                            Scroll-stopping carousels, static ad variations, and launch banners built for clarity.
                        </div>
                        <span className={styles.adMockCta}>Creative Kit</span>
                    </div>
                </div>

                {/* Deliverable Checklist */}
                <div className={styles.visualCard}>
                    <div className={styles.visualHeader}>
                        <span className={styles.visualTag}>
                            <i className="ri-stack-line" aria-hidden="true" /> Creative Deliverables
                        </span>
                        <span className={styles.visualPill}>Web &amp; Print Ready</span>
                    </div>
                    <div className={styles.checkGrid}>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Brand Identity &amp; Logos</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Social Media Carousels</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Performance Ad Designs</span>
                        </div>
                        <div className={styles.checkItem}>
                            <i className="ri-checkbox-circle-line" aria-hidden="true" />
                            <span>Pitch Decks &amp; Source Files</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.floatingCardsRow}>
            <div className={styles.floatingCard}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-palette-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Brand &amp; Ad Creatives</div>
                    <div className={styles.floatingCardSub}>Identity, social &amp; campaigns</div>
                </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCardDark}`}>
                <div className={styles.floatingCardIcon}>
                    <i className="ri-folder-zip-line" aria-hidden="true" />
                </div>
                <div>
                    <div className={styles.floatingCardTitle}>Editable Source Files</div>
                    <div className={styles.floatingCardSub}>Ready for web, social &amp; print</div>
                </div>
            </div>
        </div>
    </div>
);
