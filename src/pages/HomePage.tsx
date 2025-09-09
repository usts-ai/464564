import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Events from '../components/Events';
import GameGallery from '../components/GameGallery';
import Reservation from '../components/Reservation';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <GameGallery />
      <Events />
      <Reservation />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default HomePage;
