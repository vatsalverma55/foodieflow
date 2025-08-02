import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedRestaurants = () => {
  const [activeRestaurant, setActiveRestaurant] = useState(0);

  const featuredRestaurants = [
    {
      id: 1,
      name: "Chef Marco\'s Bistro",
      cuisine: "Italian Fine Dining",
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      chefImage: "https://randomuser.me/api/portraits/men/45.jpg",
      chefName: "Marco Rossi",
      rating: 4.9,
      reviews: 342,
      deliveryTime: "35-45 min",
      deliveryFee: 2.99,
      story: `Chef Marco brings authentic Italian flavors from his grandmother's kitchen in Tuscany. Every dish is crafted with imported ingredients and traditional techniques passed down through generations.`,
      signatureDish: "Truffle Risotto with Wild Mushrooms",
      awards: ["Michelin Recommended", "Best Italian 2023"],
      specialties: ["Handmade Pasta", "Wood-fired Pizza", "Seasonal Truffles"],
      priceRange: "$$$",
      isPartner: true
    },
    {
      id: 2,
      name: "Sakura Sushi House",
      cuisine: "Japanese Authentic",
      image: "https://images.pixabay.com/photo/2017/10/15/11/41/sushi-2853382_960_720.jpg",
      chefImage: "https://randomuser.me/api/portraits/men/32.jpg",
      chefName: "Hiroshi Tanaka",
      rating: 4.8,
      reviews: 256,
      deliveryTime: "25-35 min",
      deliveryFee: 3.49,
      story: `Master Chef Hiroshi trained in Tokyo for 15 years before bringing authentic sushi artistry to our city. Each piece is a work of art, using only the freshest fish flown in daily.`,
      signatureDish: "Omakase Selection (Chef's Choice)",
      awards: ["Sushi Master Certified", "Top Japanese 2023"],
      specialties: ["Fresh Sashimi", "Traditional Rolls", "Sake Pairings"],
      priceRange: "$$$$",
      isPartner: true
    },
    {
      id: 3,
      name: "The Green Garden",cuisine: "Plant-Based Gourmet",image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&h=400&q=80",chefImage: "https://randomuser.me/api/portraits/women/28.jpg",chefName: "Emma Thompson",rating: 4.7,reviews: 189,deliveryTime: "20-30 min",deliveryFee: 1.99,story: `Chef Emma revolutionizes plant-based cuisine with innovative techniques that make vegetables the star. Her farm-to-table approach ensures every ingredient is locally sourced and sustainably grown.`,signatureDish: "Beetroot Wellington with Cashew Cream",
      awards: ["Green Chef Award", "Sustainable Dining 2023"],
      specialties: ["Vegan Comfort Food", "Raw Preparations", "Fermented Dishes"],
      priceRange: "$$",
      isPartner: true
    }
  ];

  const nextRestaurant = () => {
    setActiveRestaurant((prev) => (prev + 1) % featuredRestaurants.length);
  };

  const prevRestaurant = () => {
    setActiveRestaurant((prev) => (prev - 1 + featuredRestaurants.length) % featuredRestaurants.length);
  };

  const currentRestaurant = featuredRestaurants[activeRestaurant];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-accent text-4xl font-semibold text-foreground mb-4">
            Featured Restaurant Partners
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Meet the culinary masters behind our most beloved restaurants and discover their signature creations
          </p>
        </div>

        {/* Main Featured Restaurant */}
        <div className="bg-card rounded-3xl overflow-hidden appetite-shadow mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Restaurant Image */}
            <div className="relative h-96 lg:h-auto overflow-hidden">
              <Image
                src={currentRestaurant.image}
                alt={currentRestaurant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Navigation Controls */}
              <button
                onClick={prevRestaurant}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 appetite-transition"
              >
                <Icon name="ChevronLeft" size={20} />
              </button>
              
              <button
                onClick={nextRestaurant}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 appetite-transition"
              >
                <Icon name="ChevronRight" size={20} />
              </button>

              {/* Awards Badge */}
              <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-2 rounded-full text-sm font-medium">
                <Icon name="Award" size={14} className="inline mr-1" />
                Featured Partner
              </div>
            </div>

            {/* Restaurant Details */}
            <div className="p-8 lg:p-12">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-semibold text-foreground mb-2">
                    {currentRestaurant.name}
                  </h3>
                  <p className="text-lg text-text-secondary">{currentRestaurant.cuisine}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center mb-1">
                    <Icon name="Star" size={16} className="text-accent mr-1" />
                    <span className="font-semibold">{currentRestaurant.rating}</span>
                    <span className="text-sm text-text-secondary ml-1">
                      ({currentRestaurant.reviews})
                    </span>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {currentRestaurant.deliveryTime} • ${currentRestaurant.deliveryFee} delivery
                  </div>
                </div>
              </div>

              {/* Chef Section */}
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image
                    src={currentRestaurant.chefImage}
                    alt={currentRestaurant.chefName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Chef {currentRestaurant.chefName}</h4>
                  <p className="text-sm text-text-secondary">Head Chef & Owner</p>
                </div>
              </div>

              {/* Story */}
              <p className="text-text-secondary mb-6 leading-relaxed">
                {currentRestaurant.story}
              </p>

              {/* Signature Dish */}
              <div className="bg-muted rounded-xl p-4 mb-6">
                <h5 className="font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="ChefHat" size={16} className="mr-2 text-primary" />
                  Signature Dish
                </h5>
                <p className="text-sm text-text-secondary">{currentRestaurant.signatureDish}</p>
              </div>

              {/* Specialties */}
              <div className="mb-6">
                <h5 className="font-semibold text-foreground mb-3">Specialties</h5>
                <div className="flex flex-wrap gap-2">
                  {currentRestaurant.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Awards */}
              <div className="mb-8">
                <h5 className="font-semibold text-foreground mb-3">Recognition</h5>
                <div className="flex flex-wrap gap-2">
                  {currentRestaurant.awards.map((award, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full flex items-center"
                    >
                      <Icon name="Trophy" size={12} className="mr-1" />
                      {award}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="default" className="flex-1">
                  <Icon name="ShoppingBag" size={16} className="mr-2" />
                  View Menu
                </Button>
                <Button variant="outline" className="flex-1">
                  <Icon name="Heart" size={16} className="mr-2" />
                  Follow Restaurant
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Restaurant Indicators */}
        <div className="flex justify-center space-x-3 mb-12">
          {featuredRestaurants.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveRestaurant(index)}
              className={`w-3 h-3 rounded-full appetite-transition ${
                index === activeRestaurant ? 'bg-primary' : 'bg-border'
              }`}
            />
          ))}
        </div>

        {/* All Partners CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Explore All Restaurant Partners
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;