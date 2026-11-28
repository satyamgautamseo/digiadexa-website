import type { ServicePageConfig } from "@/components/services/ServicePageTemplate";

export const softwareDevelopmentConfig: ServicePageConfig = {
    eyebrow: "SOFTWARE DEVELOPMENT",
    eyebrowIcon: "ri-code-s-slash-line",
    heroTitlePrefix: "Streamline operations with",
    heroTitleHighlight: "custom web software",
    heroDescription:
        "Digiadexa designs and builds custom web portals, internal workflow tools, and third-party integrations tailored to how your business actually operates.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "Explore Software Services",
    whySectionId: "why-software-development",
    whyBadge: "Why Custom Software",
    whyTitle: "Replace manual spreadsheets with tools built for your workflow",
    whySubtitle:
        "Off-the-shelf tools often force your team into awkward workarounds. Custom web software fits your exact process.",
    whyItems: [
        {
            id: 1,
            title: "Eliminate Repetitive Manual Work",
            icon: "ri-flow-chart",
            description:
                "Automate handoffs, approvals, status updates, and data entry across your team."
        },
        {
            id: 2,
            title: "Centralize Client & Team Portals",
            icon: "ri-dashboard-line",
            description:
                "Give clients or internal staff one clean place to submit requests, track progress, and access records."
        },
        {
            id: 3,
            title: "Connect Disconnected Systems",
            icon: "ri-plug-line",
            description:
                "Sync data reliably between your CRM, billing, forms, and internal databases via clean APIs."
        },
        {
            id: 4,
            title: "Scale With Confidence",
            icon: "ri-shield-keyhole-line",
            description:
                "Role-based permissions, clean codebases, and thorough testing keep operations dependable as usage grows."
        }
    ],
    includesSectionId: "software-development-included",
    includesTitle: "What our software development service includes",
    includesSubtitle:
        "Practical engineering covering custom portals, workflow tools, API integrations, and long-term maintenance.",
    includesItems: [
        {
            id: 1,
            title: "Custom Web Software",
            icon: "ri-terminal-box-line",
            description:
                "Browser-based applications built with modern frameworks, clean databases, and responsive interfaces."
        },
        {
            id: 2,
            title: "Client & Partner Portals",
            icon: "ri-user-settings-line",
            description:
                "Secure login portals for onboarding, document sharing, order tracking, and account management."
        },
        {
            id: 3,
            title: "Internal Workflow Tools",
            icon: "ri-git-branch-line",
            description:
                "Custom dashboards, approval queues, and reporting tools designed around your team's daily tasks."
        },
        {
            id: 4,
            title: "API & System Integrations",
            icon: "ri-link",
            description:
                "Connect payment gateways, CRMs, email services, ERPs, and webhooks into one cohesive flow."
        },
        {
            id: 5,
            title: "Testing & Security Practices",
            icon: "ri-shield-check-line",
            description:
                "Input validation, role-based access control, and structured QA testing before every release."
        },
        {
            id: 6,
            title: "Ongoing Maintenance",
            icon: "ri-tools-line",
            description:
                "Dependency updates, monitoring, bug fixes, and iterative feature releases as requirements evolve."
        }
    ],
    whyChooseSectionId: "why-digiadexa-software",
    whyChooseTitle: "Why choose Digiadexa for software development",
    whyChooseSubtitle:
        "Clear product scoping, maintainable code, and direct communication with the people building your system. Also need a mobile app?",
    relatedLinkText: "Explore our App Development services",
    relatedLinkHref: "/services/app-development",
    whyChooseItems: [
        {
            id: 1,
            title: "Practical Scoping First",
            icon: "ri-compass-3-line",
            description:
                "We focus on solving the highest-value workflow bottlenecks first instead of over-engineering unused features."
        },
        {
            id: 2,
            title: "Clean, Documented Code",
            icon: "ri-file-code-line",
            description:
                "Readable, modular architecture that your internal team or future engineers can easily maintain."
        },
        {
            id: 3,
            title: "Full Ownership",
            icon: "ri-key-2-line",
            description:
                "You retain full ownership of your source code, repositories, and cloud infrastructure."
        },
        {
            id: 4,
            title: "Milestone Visibility",
            icon: "ri-list-check-3",
            description:
                "Regular staging demos let your team test real working features throughout development."
        },
        {
            id: 5,
            title: "UI & UX Attention",
            icon: "ri-layout-4-line",
            description:
                "Internal tools and portals are designed to be intuitive so your staff actually enjoys using them."
        },
        {
            id: 6,
            title: "Long-Term Reliability",
            icon: "ri-refresh-line",
            description:
                "Post-launch support options ensure your software stays secure and adapts to new business rules."
        }
    ],
    processSectionId: "software-development-process",
    processTitle: "How we build and ship custom software",
    processSubtitle: "A disciplined five-stage engineering workflow from requirements to ongoing support.",
    processSteps: [
        {
            id: 1,
            step: "01",
            title: "Discovery",
            icon: "ri-search-line",
            description: "We map your current workflows, pain points, user roles, and integration requirements."
        },
        {
            id: 2,
            step: "02",
            title: "Architecture",
            icon: "ri-flow-chart",
            description: "We define the data model, UI wireframes, and technical roadmap for clear scoping."
        },
        {
            id: 3,
            step: "03",
            title: "Development",
            icon: "ri-code-s-slash-line",
            description: "We build features in iterative sprints with staging previews for your feedback."
        },
        {
            id: 4,
            step: "04",
            title: "Testing & Release",
            icon: "ri-shield-check-line",
            description: "We run QA, security, and integration checks before deploying to production."
        },
        {
            id: 5,
            step: "05",
            title: "Maintenance",
            icon: "ri-refresh-line",
            description: "We monitor stability, handle updates, and ship new enhancements as needed."
        }
    ],
    enquiry: {
        sectionId: "software-development-enquiry",
        heading: "Ready to build software tailored to your workflow?",
        description:
            "Tell us what manual process, portal, or integration you want to build. We'll review your requirements before our call.",
        points: [
            {
                icon: "ri-flow-chart",
                title: "Pre-Call Scope Review",
                subtitle: "We evaluate workflow requirements & integration needs upfront"
            },
            {
                icon: "ri-code-s-slash-line",
                title: "Clear Milestone Plan",
                subtitle: "Transparent phases, deliverables & full code ownership"
            }
        ],
        defaultService: "Software Development",
        serviceOptions: [
            "Software Development",
            "Client or Partner Portal",
            "Internal Workflow Tool",
            "API & System Integrations"
        ],
        messagePlaceholder: "Describe the workflow, users, integrations, and timeline you have in mind...",
        successMessage:
            "Thanks for reaching out. We have received your Software Development enquiry and will follow up within one business day."
    },
    faq: {
        sectionId: "software-development-faqs",
        accordionId: "softwareFaqAccordion",
        title: "Common Questions About Software Development",
        subtitle: "Answers on scoping, ownership, integrations, and post-launch maintenance.",
        ctaTitle: "Have software project questions?",
        enquiryHref: "#software-development-enquiry",
        faqs: [
            {
                id: "sw-faq-1",
                question: "What types of software does Digiadexa build?",
                ans: "We focus on custom web software, client and partner portals, internal operations dashboards, booking or intake workflows, and API integrations between your existing business tools."
            },
            {
                id: "sw-faq-2",
                question: "Who owns the source code once the project is complete?",
                ans: "You do. Upon completion, all custom source code, documentation, and repositories belong to your business."
            },
            {
                id: "sw-faq-3",
                question: "Can you integrate with our existing CRM, ERP, or payment gateway?",
                ans: "Yes. As long as your existing tools provide APIs or webhooks, we can build reliable two-way or one-way integrations."
            },
            {
                id: "sw-faq-4",
                question: "How do you estimate cost and timelines for custom software?",
                ans: "We start with a discovery and architecture phase to define exact features and user roles, then provide a clear milestone-based proposal before full development begins."
            },
            {
                id: "sw-faq-5",
                question: "Do you provide ongoing maintenance after launch?",
                ans: "Yes. We offer ongoing maintenance and support retainers for bug fixes, security updates, hosting support, and future feature additions."
            }
        ]
    }
};
