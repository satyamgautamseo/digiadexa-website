export interface SeoFeatureItem {
    id: number;
    title: string;
    icon: string;
    description: string;
}

export interface SeoProcessStep {
    id: number;
    step: string;
    title: string;
    icon: string;
    description: string;
}

export interface SeoFaqItem {
    id: string;
    question: string;
    ans: string;
}

export const whySeoMattersData: SeoFeatureItem[] = [
    {
        id: 1,
        title: "Capture High-Intent Demand",
        icon: "ri-search-eye-line",
        description:
            "Show up when buyers are actively comparing solutions, services, and providers—not just scrolling passively."
    },
    {
        id: 2,
        title: "Compound Organic Visibility",
        icon: "ri-line-chart-line",
        description:
            "Unlike paid ads that stop the moment spend pauses, strong pages and technical foundations keep working over time."
    },
    {
        id: 3,
        title: "Strengthen Site Experience",
        icon: "ri-speed-up-line",
        description:
            "Clean site architecture, faster page loads, and clear content structure improve usability for visitors and search engines alike."
    },
    {
        id: 4,
        title: "Build Credibility & Trust",
        icon: "ri-shield-check-line",
        description:
            "Consistent visibility across informational and commercial searches reinforces authority throughout the buyer journey."
    }
];

export const seoServicesIncludedData: SeoFeatureItem[] = [
    {
        id: 1,
        title: "Keyword & Topic Research",
        icon: "ri-key-2-line",
        description:
            "Map search demand, buyer intent, and topic clusters so every page targets queries your audience actually uses."
    },
    {
        id: 2,
        title: "Technical SEO",
        icon: "ri-settings-4-line",
        description:
            "Resolve crawl, indexation, site speed, Core Web Vitals, schema markup, and internal architecture bottlenecks."
    },
    {
        id: 3,
        title: "On-Page SEO",
        icon: "ri-file-edit-line",
        description:
            "Refine page titles, headings, metadata, internal linking, and content structure for clarity and relevance."
    },
    {
        id: 4,
        title: "Content Strategy",
        icon: "ri-article-line",
        description:
            "Plan and produce helpful landing pages, guides, and editorial briefs designed to answer real customer questions."
    },
    {
        id: 5,
        title: "Authority Building",
        icon: "ri-links-line",
        description:
            "Strengthen off-page trust through digital PR, relevant editorial placements, and clean citation consistency."
    },
    {
        id: 6,
        title: "Measurement & Reporting",
        icon: "ri-bar-chart-box-line",
        description:
            "Track organic visibility, landing page engagement, and qualified enquiries in clear monthly reports."
    }
];

export const relatedSeoServicesData = [
    {
        id: 1,
        title: "AI SEO",
        tag: "Related Service",
        icon: "ri-sparkling-line",
        description:
            "Structure your brand entities, helpful content, and schema so your business is clearly understood across AI-assisted search experiences."
    },
    {
        id: 2,
        title: "Local SEO",
        tag: "Related Service",
        icon: "ri-map-pin-line",
        description:
            "Strengthen Google Business Profile signals, local landing pages, and regional citations for location-based search visibility."
    }
];

export const whyChooseDigiadexaSeoData: SeoFeatureItem[] = [
    {
        id: 1,
        title: "A Clear, Prioritized Roadmap",
        icon: "ri-compass-3-line",
        description:
            "We sequence technical fixes, page updates, and new content by business impact—so you always know what is happening next."
    },
    {
        id: 2,
        title: "Transparent Communication",
        icon: "ri-chat-check-line",
        description:
            "Plain-English explanations of what we changed, why it matters, and how it connects to your broader marketing goals."
    },
    {
        id: 3,
        title: "Ongoing Measurement",
        icon: "ri-dashboard-3-line",
        description:
            "Consistent tracking across search console, analytics, and conversion paths so decisions are grounded in real site data."
    },
    {
        id: 4,
        title: "Editorial & Technical Alignment",
        icon: "ri-layout-grid-line",
        description:
            "Strategists, writers, and web developers work together so recommendations actually ship instead of sitting in a spreadsheet."
    },
    {
        id: 5,
        title: "Sustainable Best Practices",
        icon: "ri-shield-star-line",
        description:
            "White-hat, search-guideline-compliant execution focused on durable growth rather than short-lived shortcuts."
    },
    {
        id: 6,
        title: "Flexible Engagement Scope",
        icon: "ri-stack-line",
        description:
            "Start with an SEO audit or ongoing monthly program tailored to your team capacity and website stage."
    }
];

export const seoProcessData: SeoProcessStep[] = [
    {
        id: 1,
        step: "01",
        title: "Discovery",
        icon: "ri-search-line",
        description:
            "We align on your business model, priority services, target audience, and current marketing stack."
    },
    {
        id: 2,
        step: "02",
        title: "Audit",
        icon: "ri-bug-line",
        description:
            "We review technical health, crawlability, existing content performance, and search competitors."
    },
    {
        id: 3,
        step: "03",
        title: "Prioritization",
        icon: "ri-list-check-3",
        description:
            "Findings are organized into a practical roadmap ranked by effort, dependencies, and potential impact."
    },
    {
        id: 4,
        step: "04",
        title: "Implementation",
        icon: "ri-code-s-slash-line",
        description:
            "We execute technical updates, on-page optimizations, internal linking, and new content production."
    },
    {
        id: 5,
        step: "05",
        title: "Review",
        icon: "ri-refresh-line",
        description:
            "We measure performance shifts monthly, share clear reporting, and refine the next sprint of work."
    }
];

export const seoFaqData: SeoFaqItem[] = [
    {
        id: "seo-faq-1",
        question: "What is included in Digiadexa's SEO service?",
        ans: "Our core SEO engagements cover technical audits and fixes, keyword and topic research, on-page optimization, content strategy, authority building, and monthly measurement and reporting. Exact deliverables are tailored to your website's current state and goals."
    },
    {
        id: "seo-faq-2",
        question: "How long does SEO take to show meaningful progress?",
        ans: "SEO is a compounding channel rather than an instant switch. Technical improvements and on-page updates typically happen in the first few weeks, while meaningful shifts in organic visibility and qualified traffic generally build over several months depending on competition and site history."
    },
    {
        id: "seo-faq-3",
        question: "Do you guarantee #1 rankings on Google?",
        ans: "No reputable agency can guarantee specific rankings because search algorithms and competitor activity are outside any agency's control. What we do guarantee is disciplined execution, transparent reporting, and work aligned with current search best practices."
    },
    {
        id: "seo-faq-4",
        question: "How do you report on SEO progress?",
        ans: "Every month you receive a clear summary covering completed work, organic traffic trends, search visibility across priority topics, technical health checks, and next-step priorities—written in plain language without vanity metrics."
    },
    {
        id: "seo-faq-5",
        question: "How is SEO pricing structured?",
        ans: "We offer both one-time SEO audits/roadmaps and ongoing monthly retainers. After a discovery call and an initial look at your site, we provide a clear proposal outlining scope, deliverables, and transparent pricing."
    },
    {
        id: "seo-faq-6",
        question: "Can you work with our existing web developer or CMS?",
        ans: "Yes. We regularly collaborate with in-house developers and work across Next.js, WordPress, Shopify, Webflow, and custom stacks—either implementing updates directly or providing clear, developer-ready tickets."
    }
];
