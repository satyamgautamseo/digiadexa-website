export interface AiSeoFeatureItem {
    id: number;
    title: string;
    icon: string;
    description: string;
}

export interface AiSeoProcessStep {
    id: number;
    step: string;
    title: string;
    icon: string;
    description: string;
}

export interface AiSeoFaqItem {
    id: string;
    question: string;
    ans: string;
}

export const whyAiSeoMattersData: AiSeoFeatureItem[] = [
    {
        id: 1,
        title: "Visibility Beyond the Search Bar",
        icon: "ri-sparkling-line",
        description:
            "Users are increasingly discovering brands through AI-generated answers, chat assistants, and recommendation surfaces—not just traditional search results."
    },
    {
        id: 2,
        title: "Be Understood, Not Just Indexed",
        icon: "ri-brain-line",
        description:
            "AI systems pull from structured data, clear entity information, and well-organized content. Making your business machine-readable helps it surface in the right context."
    },
    {
        id: 3,
        title: "Future-Proof Your Search Presence",
        icon: "ri-shield-star-line",
        description:
            "As search evolves, the fundamentals stay the same: clean technical foundations, helpful content, and accurate business information work across both traditional and AI-assisted discovery."
    },
    {
        id: 4,
        title: "Stronger Content, Better Experience",
        icon: "ri-file-text-line",
        description:
            "AI SEO pushes you to create genuinely useful, well-structured content—which improves not just search performance but overall user experience on your site."
    }
];

export const aiSeoServicesIncludedData: AiSeoFeatureItem[] = [
    {
        id: 1,
        title: "Crawlability & Technical Foundations",
        icon: "ri-settings-4-line",
        description:
            "Ensure search engines and AI systems can efficiently crawl, render, and understand your site architecture, page hierarchy, and internal linking."
    },
    {
        id: 2,
        title: "Search-Focused Content",
        icon: "ri-article-line",
        description:
            "Create genuinely useful pages, guides, and answers structured for both traditional SERP snippets and AI-generated summaries."
    },
    {
        id: 3,
        title: "On-Page Clarity",
        icon: "ri-file-edit-line",
        description:
            "Refine page titles, headings, metadata, and content structure so the core topic and intent of every page is unambiguous to humans and machines."
    },
    {
        id: 4,
        title: "Entity & Service Information",
        icon: "ri-building-2-line",
        description:
            "Establish clear, consistent brand entity information across your site, knowledge panels, and business profiles so AI systems accurately represent who you are."
    },
    {
        id: 5,
        title: "Structured Data & Schema",
        icon: "ri-code-s-slash-line",
        description:
            "Implement appropriate schema markup—Organization, Service, FAQ, HowTo—to give search engines and AI tools explicit context about your content."
    },
    {
        id: 6,
        title: "Visibility Measurement",
        icon: "ri-bar-chart-box-line",
        description:
            "Track organic impressions, AI-referral signals where available, featured snippet appearances, and overall search performance in clear monthly reports."
    }
];

export const whyChooseDigiadexaAiSeoData: AiSeoFeatureItem[] = [
    {
        id: 1,
        title: "A Clear Roadmap",
        icon: "ri-compass-3-line",
        description:
            "We build a prioritized action plan covering technical, content, and entity improvements—sequenced by impact so you always know what comes next."
    },
    {
        id: 2,
        title: "Transparent Communication",
        icon: "ri-chat-check-line",
        description:
            "Plain-English updates on what we changed, what we observed, and how it connects to your broader marketing and business goals."
    },
    {
        id: 3,
        title: "Ongoing Measurement",
        icon: "ri-dashboard-3-line",
        description:
            "Consistent tracking across search console, analytics, and emerging AI-referral data so decisions stay grounded in real performance."
    },
    {
        id: 4,
        title: "Technical & Editorial Alignment",
        icon: "ri-layout-grid-line",
        description:
            "Schema implementation, content updates, and entity optimization are handled together—not in isolated silos—so changes actually ship."
    },
    {
        id: 5,
        title: "Guideline-Compliant Practices",
        icon: "ri-shield-check-line",
        description:
            "We follow published search engine guidelines and avoid manipulation tactics, keeping your site on solid ground as algorithms evolve."
    },
    {
        id: 6,
        title: "Flexible Engagement",
        icon: "ri-stack-line",
        description:
            "Start with an AI SEO audit, a focused schema project, or an ongoing monthly program—scaled to your team capacity and goals."
    }
];

export const aiSeoProcessData: AiSeoProcessStep[] = [
    {
        id: 1,
        step: "01",
        title: "Discovery",
        icon: "ri-search-line",
        description:
            "We learn your business model, priority services, target audience, and current digital footprint across search and AI surfaces."
    },
    {
        id: 2,
        step: "02",
        title: "Review",
        icon: "ri-file-search-line",
        description:
            "We audit your site's technical health, content clarity, entity information, schema coverage, and competitive landscape."
    },
    {
        id: 3,
        step: "03",
        title: "Prioritization",
        icon: "ri-list-check-3",
        description:
            "Findings are organized into a practical roadmap ranked by effort, dependencies, and potential visibility impact."
    },
    {
        id: 4,
        step: "04",
        title: "Implementation",
        icon: "ri-code-s-slash-line",
        description:
            "We execute technical fixes, schema markup, content restructuring, entity optimization, and on-page improvements."
    },
    {
        id: 5,
        step: "05",
        title: "Measurement",
        icon: "ri-line-chart-line",
        description:
            "We track search performance, AI-referral signals, and content visibility monthly—then refine the next sprint of work."
    }
];

export const aiSeoFaqData: AiSeoFaqItem[] = [
    {
        id: "ai-seo-faq-1",
        question: "What is AI SEO and how is it different from traditional SEO?",
        ans: "AI SEO builds on the same foundations as traditional SEO—technical health, quality content, and clear structure—but adds a focus on how AI-assisted search tools discover and present information. This includes entity optimization, structured data, and content formatted for AI-generated summaries and recommendations."
    },
    {
        id: "ai-seo-faq-2",
        question: "Can you guarantee my business will appear in AI search results?",
        ans: "No. AI-generated answers and recommendations are determined by each platform's algorithms, training data, and real-time retrieval systems. What we can do is make sure your content, entity information, and schema are as clear and comprehensive as possible—which improves the likelihood of being surfaced, but cannot guarantee any specific placement."
    },
    {
        id: "ai-seo-faq-3",
        question: "What does an AI SEO engagement typically include?",
        ans: "A typical engagement covers a technical and entity audit, structured data implementation, content restructuring for clarity and machine readability, entity profile consistency, and monthly measurement and reporting. Exact deliverables are tailored to your site's current state and goals."
    },
    {
        id: "ai-seo-faq-4",
        question: "How long before we see results from AI SEO work?",
        ans: "Technical and schema improvements can take effect within weeks once implemented. Broader visibility changes across traditional and AI-assisted search typically build over several months, depending on your site's history, competition, and the scope of work."
    },
    {
        id: "ai-seo-faq-5",
        question: "How do you report on AI SEO performance?",
        ans: "Each month you receive a summary covering completed work, organic search trends, featured snippet and knowledge panel appearances, schema validation, and next-step priorities. Where AI-referral data is available, we include those signals as well."
    },
    {
        id: "ai-seo-faq-6",
        question: "How is AI SEO pricing structured?",
        ans: "We offer one-time audits, focused schema and entity projects, and ongoing monthly programs. After a discovery call and initial site review, we provide a clear proposal with scope, deliverables, and transparent pricing—no hidden fees."
    }
];
