import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ServicesPreview from '../components/ServicesPreview';
import Accreditations from '../components/Accreditations';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page home-page">
      <Hero />
      <ServicesPreview />
      <Accreditations />
    </div>
  );
};

export default Home;
