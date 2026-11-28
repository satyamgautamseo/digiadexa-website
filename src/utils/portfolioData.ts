export type PortfolioCategory =
    | "All"
    | "Search & SEO"
    | "Paid & Social"
    | "Web & Software"
    | "Mobile Apps";

export interface PortfolioConceptItem {
    slug: string;
    title: string;
    category: Exclude<PortfolioCategory, "All">;
    badge: string;
    icon: string;
    summary: string;
    deliverables: string[];
    serviceHref: string;
    serviceLabel: string;
    overview: string;
    architecturePoints: string[];
}

export const portfolioCategories: PortfolioCategory[] = [
    "All",
    "Search & SEO",
    "Paid & Social",
    "Web & Software",
    "Mobile Apps",
];

/**
 * Clearly labelled Concept Demos (no invented client names, testimonials, or results).
 * Replace with approved Digiadexa client case studies and screenshots as they are published.
 */
export const portfolioConceptDemos: PortfolioConceptItem[] = [
    {
        slug: "b2b-technical-and-ai-seo-architecture",
        title: "B2B Technical & AI SEO Architecture",
        category: "Search & SEO",
        badge: "Concept Demo",
        icon: "ri-sparkling-line",
        summary:
            "Concept blueprint showing how service pages, schema markup, and topic clusters are structured for traditional and AI-assisted search.",
        deliverables: ["Technical Crawl Audit", "Organization & Service Schema", "Topic Cluster Map"],
        serviceHref: "/services/ai-seo",
        serviceLabel: "AI SEO Services",
        overview:
            "This concept demo illustrates how Digiadexa organizes a multi-service B2B website so both search engines and AI-assisted discovery tools can clearly parse services, FAQs, and entity relationships.",
        architecturePoints: [
            "Clean URL hierarchy separating core services, supporting guides, and FAQs",
            "JSON-LD structured data for Organization, Service, and FAQPage entities",
            "Internal linking connecting commercial landing pages with educational resources"
        ]
    },
    {
        slug: "regional-service-area-local-seo-system",
        title: "Regional Service-Area Local SEO System",
        category: "Search & SEO",
        badge: "Concept Demo",
        icon: "ri-map-pin-line",
        summary:
            "Concept layout for multi-city service businesses aligning map listings, local landing pages, and review workflows.",
        deliverables: ["Listings Alignment", "Service-Area Pages", "Review Request Workflow"],
        serviceHref: "/services/local-seo",
        serviceLabel: "Local SEO Services",
        overview:
            "This concept demo demonstrates a compliant local search setup for regional service providers—pairing accurate directory listings with helpful, non-duplicative service-area pages.",
        architecturePoints: [
            "Consistent NAP (Name, Address, Phone) and category structure across major map platforms",
            "Dedicated location pages featuring local service details and clear enquiry CTAs",
            "Simple post-service customer review invitation and response workflow"
        ]
    },
    {
        slug: "full-funnel-paid-acquisition-workspace",
        title: "Full-Funnel Paid Acquisition Workspace",
        category: "Paid & Social",
        badge: "Concept Demo",
        icon: "ri-megaphone-line",
        summary:
            "Concept campaign structure connecting Google Search Ads, Meta Ads creative testing, and conversion attribution.",
        deliverables: ["Search & Social Structure", "Creative Testing Matrix", "Conversion Tracking"],
        serviceHref: "/services/performance-marketing",
        serviceLabel: "Performance Marketing",
        overview:
            "This concept demo shows how Digiadexa separates high-intent search capture from paid social demand generation while keeping conversion tracking unified.",
        architecturePoints: [
            "Segmented Google Ads campaigns by buyer intent and negative keyword exclusions",
            "Structured Meta Ads creative testing across static, carousel, and short video formats",
            "Clean form and purchase attribution without relying on vanity metrics"
        ]
    },
    {
        slug: "multi-channel-social-content-studio",
        title: "Multi-Channel Social Content Calendar",
        category: "Paid & Social",
        badge: "Concept Demo",
        icon: "ri-share-line",
        summary:
            "Concept publishing system coordinating Instagram, Facebook, X, and LinkedIn around weekly brand pillars.",
        deliverables: ["Content Pillars", "Weekly Calendar", "Community Playbook"],
        serviceHref: "/services/social-media-marketing",
        serviceLabel: "Social Media Marketing",
        overview:
            "This concept demo illustrates a repeatable monthly social workflow—turning core business expertise into platform-native posts with clear team approvals.",
        architecturePoints: [
            "Weekly cadence balancing educational carousels, short-form video, and company updates",
            "Platform-tailored formatting across Instagram, Facebook, X, and LinkedIn",
            "Structured comment and inbox response guidelines for consistent community care"
        ]
    },
    {
        slug: "conversion-ready-business-website-and-portal",
        title: "Conversion-Ready Website & Client Portal",
        category: "Web & Software",
        badge: "Concept Demo",
        icon: "ri-layout-4-line",
        summary:
            "Concept web build combining a fast marketing front-end, flexible CMS, and a connected client workflow portal.",
        deliverables: ["Responsive UI", "CMS Architecture", "Portal & API Sync"],
        serviceHref: "/services/website-development",
        serviceLabel: "Website Development",
        overview:
            "This concept demo showcases how a marketing website and an operational client portal can share one cohesive design system and CRM pipeline.",
        architecturePoints: [
            "Mobile-first marketing pages built for speed, accessibility, and clear calls to action",
            "Modular CMS fields empowering non-technical teams to publish updates",
            "API-connected intake forms routing directly into internal workflow queues"
        ]
    },
    {
        slug: "cross-platform-service-booking-mobile-app",
        title: "Service Booking & Account Mobile App",
        category: "Mobile Apps",
        badge: "Concept Demo",
        icon: "ri-smartphone-line",
        summary:
            "Concept iOS and Android product flow for customer bookings, order tracking, and push notifications.",
        deliverables: ["iOS & Android UX", "Booking & Order Flows", "Store Release Prep"],
        serviceHref: "/services/app-development",
        serviceLabel: "App Development",
        overview:
            "This concept demo outlines a practical v1 mobile app experience focused on repeat customer actions: booking appointments, checking status, and receiving timely notifications.",
        architecturePoints: [
            "Intuitive bottom-tab navigation tailored to iOS and Android conventions",
            "Real-time status cards synced with backend customer records",
            "Structured QA and App Store / Google Play submission readiness"
        ]
    }
];
