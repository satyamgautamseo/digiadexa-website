import type { ServicePageConfig } from "@/components/services/ServicePageTemplate";

export const websiteDevelopmentConfig: ServicePageConfig = {
    eyebrow: "WEBSITE DEVELOPMENT",
    eyebrowIcon: "ri-layout-4-line",
    heroTitlePrefix: "Build a fast, conversion-ready website with",
    heroTitleHighlight: "clean web engineering",
    heroDescription:
        "Digiadexa designs and develops business websites and landing pages built for clarity, mobile responsiveness, easy CMS updates, and seamless marketing integrations.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "Explore Web Services",
    whySectionId: "why-website-development",
    whyBadge: "Why Website Development",
    whyTitle: "Your website is the foundation of every marketing channel",
    whySubtitle:
        "Even the best SEO or paid ad campaign underperforms if visitors land on a slow, confusing, or outdated site.",
    whyItems: [
        {
            id: 1,
            title: "Turn Visitors Into Enquiries",
            icon: "ri-cursor-line",
            description:
                "Clear messaging hierarchy, focused landing pages, and friction-free forms guide prospects to take action."
        },
        {
            id: 2,
            title: "Perform Smoothly on Every Screen",
            icon: "ri-smartphone-line",
            description:
                "Responsive layouts and fast page loads ensure mobile and desktop visitors get a reliable experience."
        },
        {
            id: 3,
            title: "Empower Your Team With a CMS",
            icon: "ri-edit-box-line",
            description:
                "Update copy, publish new pages, and manage media without waiting on a developer for every small edit."
        },
        {
            id: 4,
            title: "Built SEO- & Analytics-Ready",
            icon: "ri-search-eye-line",
            description:
                "Clean semantic HTML, metadata support, and proper event tracking come built in from launch day."
        }
    ],
    includesSectionId: "website-development-included",
    includesTitle: "What our website development service includes",
    includesSubtitle:
        "From UX planning and responsive front-end development to CMS setup, integrations, launch, and post-launch support.",
    includesItems: [
        {
            id: 1,
            title: "Business Websites & Landing Pages",
            icon: "ri-window-line",
            description:
                "Custom marketing websites, service pages, and campaign landing pages structured around buyer questions."
        },
        {
            id: 2,
            title: "UX & Responsive UI Design",
            icon: "ri-layout-grid-line",
            description:
                "Thoughtful wireframes and accessible, mobile-first interfaces aligned with your brand identity."
        },
        {
            id: 3,
            title: "CMS Implementation",
            icon: "ri-database-2-line",
            description:
                "Structured content management setup so your team can easily publish case studies, blogs, and service updates."
        },
        {
            id: 4,
            title: "Marketing & CRM Integrations",
            icon: "ri-plug-line",
            description:
                "Connect enquiry forms, analytics, tag managers, booking tools, and CRM pipelines reliably."
        },
        {
            id: 5,
            title: "Performance & QA Launch",
            icon: "ri-rocket-line",
            description:
                "Cross-browser testing, speed optimization, redirects, and pre-launch SEO checks before going live."
        },
        {
            id: 6,
            title: "Ongoing Maintenance & Support",
            icon: "ri-customer-service-2-line",
            description:
                "Post-launch updates, security monitoring, and iterative page improvements as your business grows."
        }
    ],
    whyChooseSectionId: "why-digiadexa-web",
    whyChooseTitle: "Why choose Digiadexa for website development",
    whyChooseSubtitle:
        "We build websites with marketing, search visibility, and maintainability in mind from the start. Need custom web portals or internal tools?",
    relatedLinkText: "Explore our Software Development services",
    relatedLinkHref: "/services/software-development",
    whyChooseItems: [
        {
            id: 1,
            title: "Marketing-First Architecture",
            icon: "ri-megaphone-line",
            description:
                "Every layout is designed around clear value propositions, trust signals, and measurable conversion actions."
        },
        {
            id: 2,
            title: "Clean, Maintainable Code",
            icon: "ri-code-s-slash-line",
            description:
                "Modern Next.js, React, or CMS builds without bloated plugins that slow down your site."
        },
        {
            id: 3,
            title: "SEO Foundations Included",
            icon: "ri-search-line",
            description:
                "Logical heading structure, fast assets, sitemaps, and clean URLs are standard on every build."
        },
        {
            id: 4,
            title: "Transparent Milestones",
            icon: "ri-list-check-3",
            description:
                "Clear staging previews at wireframe, design, and build stages so there are no surprises at launch."
        },
        {
            id: 5,
            title: "Accessible & Responsive",
            icon: "ri-smartphone-line",
            description:
                "Tested across desktop, tablet, and mobile viewports with keyboard-friendly navigation and readable contrast."
        },
        {
            id: 6,
            title: "Smooth Handoff & Support",
            icon: "ri-hand-heart-line",
            description:
                "Walkthrough documentation for your team plus optional ongoing retainers for new features."
        }
    ],
    processSectionId: "website-development-process",
    processTitle: "How we take your website from concept to launch",
    processSubtitle: "A clear five-stage build process designed for speed, quality, and easy collaboration.",
    processSteps: [
        {
            id: 1,
            step: "01",
            title: "Discovery",
            icon: "ri-search-line",
            description: "We define your audience, sitemap, key conversion goals, and required integrations."
        },
        {
            id: 2,
            step: "02",
            title: "UX & Design",
            icon: "ri-pencil-ruler-2-line",
            description: "We map page layouts, visual hierarchy, and responsive components for your approval."
        },
        {
            id: 3,
            step: "03",
            title: "Development",
            icon: "ri-code-s-slash-line",
            description: "We build the front-end, CMS structure, and form/CRM integrations on a staging link."
        },
        {
            id: 4,
            step: "04",
            title: "QA & Launch",
            icon: "ri-rocket-line",
            description: "We test speed, mobile responsiveness, forms, and redirects, then deploy cleanly."
        },
        {
            id: 5,
            step: "05",
            title: "Support",
            icon: "ri-refresh-line",
            description: "We monitor post-launch health and support ongoing page updates and enhancements."
        }
    ],
    enquiry: {
        sectionId: "website-development-enquiry",
        heading: "Ready to upgrade or launch your business website?",
        description:
            "Share your current URL (if you have one), what you need built, and your target timeline.",
        points: [
            {
                icon: "ri-layout-4-line",
                title: "Pre-Call Site Review",
                subtitle: "We review your current site UX, speed & structure upfront"
            },
            {
                icon: "ri-list-check-3",
                title: "Clear Scope & Timeline",
                subtitle: "Milestone-based delivery with transparent pricing"
            }
        ],
        defaultService: "Website Development",
        serviceOptions: [
            "Website Development",
            "Landing Page Design & Build",
            "Website Redesign",
            "CMS & Integrations"
        ],
        messagePlaceholder: "Tell us about your business, pages needed, integrations, and target launch window...",
        successMessage:
            "Thanks for reaching out. We have received your Website Development enquiry and will follow up within one business day."
    },
    faq: {
        sectionId: "website-development-faqs",
        accordionId: "websiteFaqAccordion",
        title: "Common Questions About Website Development",
        subtitle: "Answers on tech stack, timelines, CMS control, and post-launch support.",
        ctaTitle: "Have web project questions?",
        enquiryHref: "#website-development-enquiry",
        faqs: [
            {
                id: "web-faq-1",
                question: "What platforms or frameworks do you build websites with?",
                ans: "Depending on your needs, we build custom websites with Next.js and React, as well as CMS-driven marketing sites (such as WordPress, Webflow, or headless CMS setups) so your team can easily manage content."
            },
            {
                id: "web-faq-2",
                question: "How long does a typical business website take to build?",
                ans: "Focused landing pages or smaller marketing sites typically take 2 to 4 weeks, while larger multi-page websites with custom CMS and integrations generally take 4 to 8 weeks depending on content readiness."
            },
            {
                id: "web-faq-3",
                question: "Will our team be able to edit text and images after launch?",
                ans: "Yes. We configure clean CMS fields or modular sections and provide a walkthrough so your team can update copy, images, and blog or service pages independently."
            },
            {
                id: "web-faq-4",
                question: "Do you handle SEO basics during website development?",
                ans: "Yes. Semantic headings, meta tags, clean URLs, image optimization, sitemaps, and redirect mapping are included as standard parts of our build process."
            },
            {
                id: "web-faq-5",
                question: "Do you offer ongoing website maintenance after launch?",
                ans: "Yes. We provide optional monthly support plans covering updates, backups, performance checks, and new landing page or feature additions."
            }
        ]
    }
};
