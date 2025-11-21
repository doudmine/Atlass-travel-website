
import React from 'react';
import Hero from '../components/Hero';
import TourGrid from '../components/TourGrid';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <TourGrid />
      <Testimonials />
    </>
  );
};

export default Home;
