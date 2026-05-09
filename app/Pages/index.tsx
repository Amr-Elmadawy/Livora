import React from 'react'
import Hero from './Hero/page'
import MarqueeSlider1 from './MarqueeSlider1/page'
import About from './About/page'
import WorkBanner from './Work-Banner/page'
import Expertise from './Our-Expertise/page'
import Testimonial from './Testimonial/page'
import Faqs from './Faqs/page'
import Contact from './Contact/page'
import Gallery from './Gallery/page'

export default function Index() {
  return (
    <>
    <Hero />
    <MarqueeSlider1 />
    <About />
    <WorkBanner />
    <Expertise /> 
    <Testimonial/>
    <Faqs/>
    <Contact/>
    <Gallery />
    </>
  )
}
