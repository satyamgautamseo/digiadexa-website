import type { Metadata } from 'next';
import About from '@/components/sections/about'
import ContactForm from '@/components/sections/contactForm'
import Faqs from '@/components/sections/faqs'
import Hero from '@/components/sections/hero'
import Partners from '@/components/sections/partners'
import Reviews from '@/components/sections/reviews'
import Services from '@/components/sections/services'
import WhyChooseUs from '@/components/sections/whyChooseUs'
import WorkingProcess from '@/components/sections/workingProcess'
import { getSiteSettings, buildOrganizationJsonLd, buildWebSiteJsonLd, buildLocalBusinessJsonLd, getSiteUrl } from '@/lib/seo'
import React from 'react'

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    return {
        title: "Digiadexa — Digital Marketing, SEO & Software Development Agency",
        description:
            "Digiadexa helps businesses grow with SEO, AI SEO, local SEO, performance marketing, social media, website development, software portals, and mobile app development.",
        alternates: {
            canonical: `${siteUrl}/`,
        },
        openGraph: {
            title: "Digiadexa — Digital Marketing & Software Development Agency",
            description:
                "Full-service digital growth: SEO, paid media, web development, software, and mobile apps — all under one roof.",
            url: `${siteUrl}/`,
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Digiadexa — Digital Marketing & Software Development Agency",
            description: "SEO, performance marketing, web, software, and app development by Digiadexa.",
        },
    };
}

export default async function Home() {
  const settings = await getSiteSettings();
  const orgJsonLd = buildOrganizationJsonLd(settings);
  const webSiteJsonLd = buildWebSiteJsonLd(settings);
  const localBizJsonLd = buildLocalBusinessJsonLd(settings);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }} />
      {localBizJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBizJsonLd) }} />
      )}
      <Hero />
      <Partners />
      <About />
      <Services />
      <WorkingProcess />
      <Reviews />
      <WhyChooseUs />
      <ContactForm />
      <Faqs />
    </main>
  )
}
