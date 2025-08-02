import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import IndianFoodMenu from './components/IndianFoodMenu';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <IndianFoodMenu />
      </main>
      
      <Footer />
    </div>
  );
};

export default Homepage;