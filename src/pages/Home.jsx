import React from 'react';

import Hero from '../home/Hero';
import TrustStrip from '../home/TrustStrip';
import ServicesOverview from '../home/ServicesOverview';
// import WhyChooseUs from '../home/WhyChooseUs';
// import HowItWorks from '../home/HowItWorks';
import Testimonials from '../home/Testimonials';
import CTASection from '../home/CTASection';

const Home = () => {
    return(
        <>
        <Hero />
        <TrustStrip />
        <ServicesOverview />
        {/* <WhyChooseUs /> */}
        {/* <HowItWorks /> */}
        <Testimonials />
        <CTASection />
        </>
    )
}

export default Home;