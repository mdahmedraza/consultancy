import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Header from './component/Header';
import Footer from './component/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import WhyChooseUs from './home/WhyChooseUs';
import HowItWorks from './home/HowItWorks';
import Contact from './pages/Contact';


const App = () => {
  return(
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/whyus' element={<WhyChooseUs />} />
        <Route path='/process' element={<HowItWorks />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;