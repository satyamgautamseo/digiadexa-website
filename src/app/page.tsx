import About from '@/components/sections/about'
import ContactForm from '@/components/sections/contactForm'
import Faqs from '@/components/sections/faqs'
import Hero from '@/components/sections/hero'
import Partners from '@/components/sections/partners'
import Reviews from '@/components/sections/reviews'
import Services from '@/components/sections/services'
import WhyChooseUs from '@/components/sections/whyChooseUs'
import WorkingProcess from '@/components/sections/workingProcess'
import React from 'react'

const Home = () => {
  return (
    <main>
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

export default Home
