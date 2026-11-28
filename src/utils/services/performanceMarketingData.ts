import type { ServicePageConfig } from "@/components/services/ServicePageTemplate";

export const performanceMarketingConfig: ServicePageConfig = {
    eyebrow: "PERFORMANCE MARKETING",
    eyebrowIcon: "ri-megaphone-line",
    heroTitlePrefix: "Drive measurable leads and sales with",
    heroTitleHighlight: "disciplined paid media",
    heroDescription:
        "Digiadexa plans, builds, and optimizes paid acquisition campaigns across search and social channels—pairing clear attribution with ongoing creative and budget management.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "Explore Paid Media Services",
    whySectionId: "why-performance-marketing",
    whyBadge: "Why Performance Marketing",
    whyTitle: "Reach high-intent buyers without wasting ad spend",
    whySubtitle:
        "Paid media works best when targeting, landing pages, and conversion tracking are aligned from day one.",
    whyItems: [
        {
            id: 1,
            title: "Capture Immediate Demand",
            icon: "ri-focus-3-line",
            description:
                "Put your offer in front of buyers actively searching for your solution or comparing options in your category."
        },
        {
            id: 2,
            title: "Test Messaging Quickly",
            icon: "ri-flask-line",
            description:
                "Structured creative and audience tests show which angles, offers, and formats resonate before you scale spend."
        },
        {
            id: 3,
            title: "Track Every Conversion Path",
            icon: "ri-bar-chart-2-line",
            description:
                "Clean pixel, tag, and server-side or CRM tracking ensures you see which campaigns actually drive qualified enquiries and sales."
        },
        {
            id: 4,
            title: "Align Spend With Margins",
            icon: "ri-scales-3-line",
            description:
                "Budget pacing and bid adjustments focus on cost per qualified lead or return on ad spend rather than vanity clicks."
        }
    ],
    includesSectionId: "performance-marketing-included",
    includesTitle: "What our performance marketing service includes",
    includesSubtitle:
        "End-to-end campaign strategy, setup, optimization, and transparent reporting tied to real business goals.",
    includesItems: [
        {
            id: 1,
            title: "Paid Acquisition Strategy",
            icon: "ri-compass-3-line",
            description:
                "Channel selection, funnel mapping, audience segmentation, and budget allocation tailored to your unit economics."
        },
        {
            id: 2,
            title: "Campaign Setup & Structure",
            icon: "ri-settings-4-line",
            description:
                "Clean account architecture across Google Ads and paid social platforms with proper exclusions, naming, and geo-targeting."
        },
        {
            id: 3,
            title: "Ad Copy & Creative Direction",
            icon: "ri-palette-line",
            description:
                "Conversion-focused headlines, responsive search assets, and paid social creative briefs built for testing."
        },
        {
            id: 4,
            title: "Ongoing Optimization",
            icon: "ri-speed-up-line",
            description:
                "Regular search term pruning, bid refinement, audience updates, and creative rotation to prevent fatigue."
        },
        {
            id: 5,
            title: "Lead & Sales Measurement",
            icon: "ri-line-chart-line",
            description:
                "Conversion tracking setup for forms, calls, and purchases so campaign decisions are grounded in accurate data."
        },
        {
            id: 6,
            title: "Clear Monthly Reporting",
            icon: "ri-file-chart-line",
            description:
                "Straightforward summaries of spend, cost per conversion, learnings from tests, and next-month priorities."
        }
    ],
    whyChooseSectionId: "why-digiadexa-performance",
    whyChooseTitle: "Why choose Digiadexa for performance marketing",
    whyChooseSubtitle:
        "Transparent account ownership, disciplined testing, and close alignment with your landing pages. Need stronger conversion pages too?",
    relatedLinkText: "Explore our Website Development services",
    relatedLinkHref: "/services/website-development",
    whyChooseItems: [
        {
            id: 1,
            title: "You Own Your Ad Accounts",
            icon: "ri-shield-user-line",
            description:
                "All campaigns, audiences, and historical data stay inside your own ad accounts with full visibility at all times."
        },
        {
            id: 2,
            title: "Landing Page Alignment",
            icon: "ri-layout-4-line",
            description:
                "We review where traffic lands and flag friction in forms, messaging, or page speed before scaling budget."
        },
        {
            id: 3,
            title: "Structured Testing Cadence",
            icon: "ri-list-check-3",
            description:
                "Every month has clear hypotheses—new creatives, keyword refinements, or bid tests—rather than set-and-forget management."
        },
        {
            id: 4,
            title: "No Vanity Metrics",
            icon: "ri-dashboard-3-line",
            description:
                "We focus on qualified leads, pipeline quality, and sales outcomes rather than raw impressions or clicks alone."
        },
        {
            id: 5,
            title: "Honest Budget Guidance",
            icon: "ri-chat-check-line",
            description:
                "If a channel isn't working or needs a different offer, we tell you directly and recommend practical adjustments."
        },
        {
            id: 6,
            title: "Cross-Channel Perspective",
            icon: "ri-links-line",
            description:
                "Paid campaigns coordinate smoothly with your SEO and social content so your brand message stays consistent."
        }
    ],
    processSectionId: "performance-marketing-process",
    processTitle: "How we run your paid acquisition",
    processSubtitle: "A repeatable five-stage workflow from audit and tracking setup to continuous optimization.",
    processSteps: [
        {
            id: 1,
            step: "01",
            title: "Discovery",
            icon: "ri-search-line",
            description: "We align on your margins, target customers, sales cycle, and priority offers."
        },
        {
            id: 2,
            step: "02",
            title: "Audit & Tracking",
            icon: "ri-bug-line",
            description: "We review past ad accounts, conversion tracking accuracy, and landing page readiness."
        },
        {
            id: 3,
            step: "03",
            title: "Campaign Build",
            icon: "ri-tools-line",
            description: "We structure campaigns, audiences, negative keywords, and ad creatives for launch."
        },
        {
            id: 4,
            step: "04",
            title: "Optimization",
            icon: "ri-refresh-line",
            description: "We monitor pacing, refine bids and targeting, and test fresh creative variations."
        },
        {
            id: 5,
            step: "05",
            title: "Reporting",
            icon: "ri-bar-chart-box-line",
            description: "We review lead and sales performance with you and plan the next sprint of improvements."
        }
    ],
    enquiry: {
        sectionId: "performance-marketing-enquiry",
        heading: "Ready to scale qualified leads with paid media?",
        description:
            "Share your website, target audience, and monthly budget range. We'll review your current setup before our discovery call.",
        points: [
            {
                icon: "ri-search-eye-line",
                title: "Pre-Call Funnel Check",
                subtitle: "We review your landing pages & tracking readiness upfront"
            },
            {
                icon: "ri-bar-chart-box-line",
                title: "Clear Channel Plan",
                subtitle: "Realistic expectations with zero guaranteed ROAS promises"
            }
        ],
        defaultService: "Performance Marketing",
        serviceOptions: [
            "Performance Marketing",
            "Google Search Ads",
            "Paid Social Campaigns",
            "Conversion Tracking & Audit"
        ],
        messagePlaceholder: "Tell us about your products/services, target markets, and paid media goals...",
        successMessage:
            "Thanks for reaching out. We have received your Performance Marketing enquiry and will follow up within one business day."
    },
    faq: {
        sectionId: "performance-marketing-faqs",
        accordionId: "performanceFaqAccordion",
        title: "Common Questions About Performance Marketing",
        subtitle: "Straightforward answers on ad spend, platforms, tracking, and timelines.",
        ctaTitle: "Have paid media questions?",
        enquiryHref: "#performance-marketing-enquiry",
        faqs: [
            {
                id: "pm-faq-1",
                question: "Which ad platforms do you manage?",
                ans: "We primarily manage Google Ads (Search, Shopping, Display, YouTube) and Meta Ads (Facebook and Instagram), as well as LinkedIn Ads for B2B lead generation when it fits the audience."
            },
            {
                id: "pm-faq-2",
                question: "Is ad spend included in your management fee?",
                ans: "No. Your ad spend is paid directly to Google, Meta, or LinkedIn from your own billing method inside your own ad account. Our fee covers strategy, setup, creative direction, optimization, and reporting."
            },
            {
                id: "pm-faq-3",
                question: "How long does it take to see results from paid ads?",
                ans: "Paid campaigns can start generating traffic and enquiries shortly after launch, though the first 30 to 60 days are typically focused on gathering conversion data, refining targeting, and improving cost per lead."
            },
            {
                id: "pm-faq-4",
                question: "Do you guarantee a specific ROAS or cost per lead?",
                ans: "No. Market competition, offer strength, landing page conversion rates, and seasonality all affect ad performance. We commit to disciplined testing, clean tracking, and transparent reporting."
            },
            {
                id: "pm-faq-5",
                question: "What if our conversion tracking is currently broken or incomplete?",
                ans: "Setting up or auditing conversion tracking—such as Google Tag Manager, GA4 events, and platform pixels—is one of the first steps we handle before scaling ad spend."
            }
        ]
    }
};
