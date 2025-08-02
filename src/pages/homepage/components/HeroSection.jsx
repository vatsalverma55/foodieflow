import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  return (
    <section className="relative h-screen bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
      {/* Content */}
      <div className="text-center text-white px-4 max-w-4xl">
        <h1 className="font-accent text-5xl md:text-7xl font-semibold mb-6 leading-tight">
          Authentic Indian
          <span className="block text-accent">Food Delivery</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
          Order delicious Indian cuisine and get it delivered fresh to your doorstep
        </p>
        
        {/* Simplified Search Bar - No Address Input */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Icon 
                name="Search" 
                size={20} 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder="Search for your favorite Indian dishes..."
                className="w-full pl-12 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
            </div>
            <Button variant="default" size="lg" className="px-8">
              <Icon name="ShoppingBag" size={20} className="mr-2" />
              Browse Menu
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;