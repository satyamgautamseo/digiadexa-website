import type { ServicePageConfig } from "@/components/services/ServicePageTemplate";

export const appDevelopmentConfig: ServicePageConfig = {
    eyebrow: "APP DEVELOPMENT",
    eyebrowIcon: "ri-smartphone-line",
    heroTitlePrefix: "Launch reliable mobile experiences with",
    heroTitleHighlight: "custom app development",
    heroDescription:
        "Digiadexa handles mobile app planning, UI/UX design, iOS and Android development, testing, store release, and ongoing maintenance—built for real-world usability.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "Explore App Services",
    whySectionId: "why-app-development",
    whyBadge: "Why Mobile Apps Matter",
    whyTitle: "Put your product or service directly in your customers' hands",
    whySubtitle:
        "A well-built mobile app makes repeat bookings, account access, and notifications effortless for your users.",
    whyItems: [
        {
            id: 1,
            title: "Faster Repeat Engagement",
            icon: "ri-smartphone-line",
            description:
                "Give customers one-tap access to orders, bookings, loyalty, or service updates without opening a browser."
        },
        {
            id: 2,
            title: "Designed for Mobile Habits",
            icon: "ri-layout-masonry-line",
            description:
                "Thumb-friendly navigation, clear screens, and responsive gestures make daily use intuitive."
        },
        {
            id: 3,
            title: "Direct Notifications & Updates",
            icon: "ri-notification-3-line",
            description:
                "Keep users informed about order status, appointment reminders, and relevant updates."
        },
        {
            id: 4,
            title: "Connected to Your Backend",
            icon: "ri-plug-line",
            description:
                "Sync accounts, inventory, and user activity cleanly with your web platform or internal systems."
        }
    ],
    includesSectionId: "app-development-included",
    includesTitle: "What our app development service includes",
    includesSubtitle:
        "End-to-end mobile delivery covering product planning, design, development, QA testing, store submission, and maintenance.",
    includesItems: [
        {
            id: 1,
            title: "Mobile App Planning",
            icon: "ri-compass-3-line",
            description:
                "Define core MVP features, user flows, platform approach, and technical architecture before writing code."
        },
        {
            id: 2,
            title: "UI/UX Mobile Design",
            icon: "ri-palette-line",
            description:
                "Interactive screen designs and component systems tailored for iOS and Android usability conventions."
        },
        {
            id: 3,
            title: "iOS & Android Development",
            icon: "ri-code-s-slash-line",
            description:
                "Clean mobile engineering connected to secure APIs, authentication, and push notifications."
        },
        {
            id: 4,
            title: "Device & QA Testing",
            icon: "ri-bug-line",
            description:
                "Thorough testing across screen sizes, OS versions, and network conditions to catch issues early."
        },
        {
            id: 5,
            title: "App Store & Play Store Release",
            icon: "ri-store-3-line",
            description:
                "Prepare store listings, screenshots, privacy details, and build submissions for review."
        },
        {
            id: 6,
            title: "Post-Launch Maintenance",
            icon: "ri-refresh-line",
            description:
                "OS compatibility updates, performance monitoring, bug fixes, and new feature iterations."
        }
    ],
    whyChooseSectionId: "why-digiadexa-apps",
    whyChooseTitle: "Why choose Digiadexa for app development",
    whyChooseSubtitle:
        "Focused MVP scoping, transparent milestones, and reliable post-launch support. Need a web portal or backend API alongside your app?",
    relatedLinkText: "Explore our Software Development services",
    relatedLinkHref: "/services/software-development",
    whyChooseItems: [
        {
            id: 1,
            title: "MVP-First Discipline",
            icon: "ri-focus-3-line",
            description:
                "We help prioritize essential v1 features so you launch sooner and validate with real users."
        },
        {
            id: 2,
            title: "Cross-Platform Efficiency",
            icon: "ri-device-line",
            description:
                "Where appropriate, shared codebases reduce cost and keep iOS and Android releases synchronized."
        },
        {
            id: 3,
            title: "Transparent Staging Builds",
            icon: "ri-eye-line",
            description:
                "Test real beta builds on your own phone via TestFlight and internal testing tracks throughout the project."
        },
        {
            id: 4,
            title: "Store Guideline Readiness",
            icon: "ri-shield-check-line",
            description:
                "We plan around Apple App Store and Google Play review requirements early to avoid launch delays."
        },
        {
            id: 5,
            title: "Full Code Ownership",
            icon: "ri-key-2-line",
            description:
                "Your business retains ownership of all source code, design files, and store developer accounts."
        },
        {
            id: 6,
            title: "Long-Term Support",
            icon: "ri-customer-service-2-line",
            description:
                "Ongoing maintenance keeps your app compatible with new iOS and Android OS updates."
        }
    ],
    processSectionId: "app-development-process",
    processTitle: "How we take your mobile app to release",
    processSubtitle: "A clear five-stage process from product planning to App Store launch and maintenance.",
    processSteps: [
        {
            id: 1,
            step: "01",
            title: "Planning",
            icon: "ri-compass-3-line",
            description: "We define target users, core features, platform scope, and backend needs."
        },
        {
            id: 2,
            step: "02",
            title: "Design",
            icon: "ri-pencil-ruler-2-line",
            description: "We create user flows, wireframes, and mobile UI screens for your review."
        },
        {
            id: 3,
            step: "03",
            title: "Development",
            icon: "ri-code-s-slash-line",
            description: "We build the app, APIs, and notifications with regular beta builds."
        },
        {
            id: 4,
            step: "04",
            title: "Testing & Release",
            icon: "ri-store-3-line",
            description: "We run device QA and manage App Store and Google Play submissions."
        },
        {
            id: 5,
            step: "05",
            title: "Maintenance",
            icon: "ri-refresh-line",
            description: "We support OS updates, crash monitoring, and ongoing feature releases."
        }
    ],
    enquiry: {
        sectionId: "app-development-enquiry",
        heading: "Ready to plan and build your mobile app?",
        description:
            "Share your app idea, target platforms (iOS, Android, or both), and timeline. We'll review your scope before our call.",
        points: [
            {
                icon: "ri-smartphone-line",
                title: "Pre-Call Scope Review",
                subtitle: "We evaluate MVP features, platforms & backend needs upfront"
            },
            {
                icon: "ri-store-3-line",
                title: "Clear Milestone Roadmap",
                subtitle: "Design, beta builds, store release & maintenance"
            }
        ],
        defaultService: "App Development",
        serviceOptions: [
            "App Development",
            "iOS & Android MVP",
            "Mobile App UI/UX Design",
            "App Maintenance & Updates"
        ],
        messagePlaceholder: "Tell us about your app concept, target users, iOS/Android needs, and timeline...",
        successMessage:
            "Thanks for reaching out. We have received your App Development enquiry and will follow up within one business day."
    },
    faq: {
        sectionId: "app-development-faqs",
        accordionId: "appFaqAccordion",
        title: "Common Questions About App Development",
        subtitle: "Answers on iOS/Android platforms, timelines, store publishing, and maintenance.",
        ctaTitle: "Have mobile app questions?",
        enquiryHref: "#app-development-enquiry",
        faqs: [
            {
                id: "app-faq-1",
                question: "Do you build for both iOS and Android?",
                ans: "Yes. Depending on your performance and budget goals, we can build cross-platform apps for both iOS and Android from a shared codebase or native-focused builds."
            },
            {
                id: "app-faq-2",
                question: "How long does it take to build a mobile app?",
                ans: "A focused MVP typically takes 6 to 12 weeks from design to store submission, while more complex apps with custom backends or hardware integrations take longer."
            },
            {
                id: "app-faq-3",
                question: "Do you help publish the app to the Apple App Store and Google Play?",
                ans: "Yes. We assist with preparing store assets, configuring your developer accounts, and submitting builds through the review process."
            },
            {
                id: "app-faq-4",
                question: "Can you also build the backend API or admin dashboard?",
                ans: "Yes. Most mobile apps need a backend API and admin panel, which we build alongside the mobile app under a unified scope."
            },
            {
                id: "app-faq-5",
                question: "What happens after the app launches?",
                ans: "We offer ongoing maintenance plans to handle iOS and Android OS updates, library upgrades, bug fixes, and new feature releases."
            }
        ]
    }
};
