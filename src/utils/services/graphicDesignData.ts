import type { ServicePageConfig } from "@/components/services/ServicePageTemplate";

export const graphicDesignConfig: ServicePageConfig = {
    eyebrow: "GRAPHIC DESIGN SERVICES",
    eyebrowIcon: "ri-palette-line",
    heroTitlePrefix: "Communicate your brand clearly with",
    heroTitleHighlight: "purpose-built graphic design",
    heroDescription:
        "Digiadexa crafts cohesive brand identities, scroll-stopping social media creatives, and high-clarity ad designs that help businesses stand out across digital and print touchpoints.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "Explore Design Services",
    whySectionId: "why-graphic-design",
    whyBadge: "Why Graphic Design Matters",
    whyTitle: "Strong visual design builds instant trust before a word is read",
    whySubtitle:
        "Consistent, well-structured visuals make your brand recognizable across feeds, ads, decks, and websites.",
    whyItems: [
        {
            id: 1,
            title: "Immediate Brand Recognition",
            icon: "ri-sparkling-line",
            description:
                "Cohesive typography, color systems, and layouts make your business easy to spot across every channel."
        },
        {
            id: 2,
            title: "Clearer Message Hierarchy",
            icon: "ri-layout-masonry-line",
            description:
                "Thoughtful visual hierarchy guides the viewer's eye straight to your core offer, product benefit, and CTA."
        },
        {
            id: 3,
            title: "Better Ad & Social Creative",
            icon: "ri-megaphone-line",
            description:
                "Custom campaign visuals outperform generic stock templates and keep paid and organic feeds looking sharp."
        },
        {
            id: 4,
            title: "Consistent Multi-Channel Assets",
            icon: "ri-stack-line",
            description:
                "From pitch decks and brochures to Instagram carousels, every deliverable follows one unified visual standard."
        }
    ],
    includesSectionId: "graphic-design-included",
    includesTitle: "What our graphic design service includes",
    includesSubtitle:
        "Practical, brand-aligned creative deliverables built for marketing teams, founders, and growing businesses.",
    includesItems: [
        {
            id: 1,
            title: "Brand Identity & Logo Systems",
            icon: "ri-pen-nib-line",
            description:
                "Logos, color palettes, typography pairings, and practical brand guidelines for consistent everyday use."
        },
        {
            id: 2,
            title: "Social Media Creatives",
            icon: "ri-image-edit-line",
            description:
                "Custom carousels, quote cards, product spotlights, and announcement graphics sized for each platform."
        },
        {
            id: 3,
            title: "Performance Ad Designs",
            icon: "ri-advertisement-line",
            description:
                "Static and carousel ad variations designed around clear hooks, readable copy, and strong visual contrast."
        },
        {
            id: 4,
            title: "Marketing Collateral & Decks",
            icon: "ri-slideshow-3-line",
            description:
                "Clean company profiles, pitch decks, brochures, flyers, and event banners ready for digital or print."
        },
        {
            id: 5,
            title: "Website & UI Visual Assets",
            icon: "ri-macbook-line",
            description:
                "Custom hero illustrations, feature graphics, icons, and product mockups tailored to your web pages."
        },
        {
            id: 6,
            title: "Print-Ready & Source Files",
            icon: "ri-folder-zip-line",
            description:
                "Organized final exports in web and print formats along with editable source files for your internal team."
        }
    ],
    whyChooseSectionId: "why-digiadexa-design",
    whyChooseTitle: "Why choose Digiadexa for graphic design",
    whyChooseSubtitle:
        "Marketing-aware design built to support real campaigns—not isolated artwork. Pairing new creatives with paid campaigns?",
    relatedLinkText: "Explore our Performance Marketing services",
    relatedLinkHref: "/services/performance-marketing",
    whyChooseItems: [
        {
            id: 1,
            title: "Marketing-First Thinking",
            icon: "ri-focus-3-line",
            description:
                "Every visual is designed around audience clarity, platform specs, and conversion goals—not just decoration."
        },
        {
            id: 2,
            title: "No Generic Templates",
            icon: "ri-brush-line",
            description:
                "We craft original layouts and brand elements tailored to your positioning rather than recycling overused presets."
        },
        {
            id: 3,
            title: "Structured Feedback Rounds",
            icon: "ri-checkbox-circle-line",
            description:
                "Clear concept previews and organized revision cycles keep projects moving smoothly without guesswork."
        },
        {
            id: 4,
            title: "Ready-to-Use Formats",
            icon: "ri-file-list-3-line",
            description:
                "Receive properly sized exports for Instagram, LinkedIn, Meta Ads, web banners, and print production."
        },
        {
            id: 5,
            title: "Tight Alignment With Web & Social",
            icon: "ri-links-line",
            description:
                "Because we also build websites and run campaigns, your creatives fit seamlessly into your broader funnel."
        },
        {
            id: 6,
            title: "Reliable Turnaround",
            icon: "ri-time-line",
            description:
                "Predictable delivery timelines for both one-off brand projects and ongoing monthly creative support."
        }
    ],
    processSectionId: "graphic-design-process",
    processTitle: "How we deliver graphic design projects",
    processSubtitle: "A clear five-step creative workflow from brand brief to final production files.",
    processSteps: [
        {
            id: 1,
            step: "01",
            title: "Creative Brief",
            icon: "ri-search-line",
            description: "We align on your brand guidelines, target audience, deliverables, and campaign goals."
        },
        {
            id: 2,
            step: "02",
            title: "Visual Direction",
            icon: "ri-compass-3-line",
            description: "We define layout structure, typography hierarchy, color usage, and creative references."
        },
        {
            id: 3,
            step: "03",
            title: "Design Concepts",
            icon: "ri-palette-line",
            description: "We craft initial brand, social, or ad creative concepts for your team to review."
        },
        {
            id: 4,
            step: "04",
            title: "Refinement",
            icon: "ri-edit-2-line",
            description: "We incorporate feedback, fine-tune spacing and copy balance, and adapt sizes per channel."
        },
        {
            id: 5,
            step: "05",
            title: "Final Handover",
            icon: "ri-folder-check-line",
            description: "We deliver organized web, social, and print-ready exports along with source files."
        }
    ],
    enquiry: {
        sectionId: "graphic-design-enquiry",
        heading: "Ready to upgrade your brand visuals?",
        description:
            "Tell us what you need designed—from a full brand identity refresh to ongoing social and ad creatives. We will prepare ideas for our discovery call.",
        points: [
            {
                icon: "ri-palette-line",
                title: "Visual Review Upfront",
                subtitle: "We review your current brand assets & creative needs before the call"
            },
            {
                icon: "ri-file-check-line",
                title: "Clear Scope & Formats",
                subtitle: "Defined deliverables, revision rounds & source-file ownership"
            }
        ],
        defaultService: "Graphic Design",
        serviceOptions: [
            "Graphic Design",
            "Brand Identity & Logo",
            "Social Media & Ad Creatives",
            "Pitch Decks & Marketing Collateral"
        ],
        messagePlaceholder: "Tell us about your brand, the design deliverables you need, and your timeline...",
        successMessage:
            "Thanks for reaching out. We have received your Graphic Design enquiry and will follow up within one business day."
    },
    faq: {
        sectionId: "graphic-design-faqs",
        accordionId: "graphicDesignFaqAccordion",
        title: "Common Questions About Graphic Design",
        subtitle: "Clear answers on deliverables, revisions, file formats, and ongoing creative support.",
        ctaTitle: "Have graphic design questions?",
        enquiryHref: "#graphic-design-enquiry",
        faqs: [
            {
                id: "gd-faq-1",
                question: "What types of graphic design work does Digiadexa handle?",
                ans: "We design brand identities, logos, social media carousels and post graphics, performance ad creatives, pitch decks, brochures, and custom website visuals."
            },
            {
                id: "gd-faq-2",
                question: "Do we receive editable source files after the project?",
                ans: "Yes. Once final designs are approved, we deliver organized exports (PNG, JPG, SVG, PDF) along with the editable source files."
            },
            {
                id: "gd-faq-3",
                question: "Can you work within our existing brand guidelines?",
                ans: "Yes. If you already have established colors, fonts, and brand rules, we follow them closely so every new creative stays consistent."
            },
            {
                id: "gd-faq-4",
                question: "How do revisions work during a design project?",
                ans: "Each project includes structured review checkpoints where your team can share consolidated feedback so we refine layouts cleanly and on schedule."
            },
            {
                id: "gd-faq-5",
                question: "Can we book ongoing monthly design support for ads and social media?",
                ans: "Yes. Many clients combine ongoing graphic design with our Social Media Marketing or Performance Marketing services for regular creative output."
            }
        ]
    }
};
