import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ServicesPreview from '../components/ServicesPreview';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page home-page">
      <Hero />
      <ServicesPreview />
      {/* We will add Accreditations Marquee here if needed, but keeping it simple and premium for now */}
    </div>
  );
};

export default Home;
