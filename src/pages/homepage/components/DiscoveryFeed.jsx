import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DiscoveryFeed = () => {
  const trendingDishes = [
    {
      id: 1,
      name: "Truffle Mushroom Risotto",
      restaurant: "Bella Vista",
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      price: 28.99,
      rating: 4.8,
      reviews: 124,
      tags: ["Vegetarian", "Premium"],
      trending: true
    },
    {
      id: 2,
      name: "Korean BBQ Tacos",
      restaurant: "Seoul Kitchen",
      image: "https://images.pixabay.com/photo/2017/05/07/08/56/pancakes-2291908_960_720.jpg",
      price: 16.50,
      rating: 4.9,
      reviews: 89,
      tags: ["Fusion", "Spicy"],
      trending: true
    },
    {
      id: 3,
      name: "Artisan Sourdough Pizza",
      restaurant: "Dough & Co",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&h=300&q=80",
      price: 22.00,
      rating: 4.7,
      reviews: 156,
      tags: ["Artisan", "Wood-fired"],
      trending: false
    },
    {
      id: 4,
      name: "Miso Glazed Salmon",
      restaurant: "Ocean\'s Edge",
      image: "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      price: 32.99,
      rating: 4.9,
      reviews: 78,
      tags: ["Healthy", "Gluten-free"],
      trending: true
    }
  ];

  const newRestaurants = [
    {
      id: 1,
      name: "The Green Table",
      cuisine: "Plant-Based",
      image: "https://images.pixabay.com/photo/2017/05/07/08/56/pancakes-2291908_960_720.jpg",
      rating: 4.6,
      deliveryTime: "25-35 min",
      isNew: true,
      specialOffer: "20% off first order"
    },
    {
      id: 2,
      name: "Spice Route",
      cuisine: "Indian Fusion",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&h=300&q=80",
      rating: 4.8,
      deliveryTime: "30-40 min",
      isNew: true,
      specialOffer: "Free appetizer"
    }
  ];

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-accent text-4xl font-semibold text-foreground mb-4">
            Personalized for You
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover trending dishes and new restaurants based on your taste preferences and location
          </p>
        </div>

        {/* Trending Dishes */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-semibold text-foreground flex items-center">
              <Icon name="TrendingUp" size={24} className="mr-3 text-accent" />
              Trending Now
            </h3>
            <Button variant="outline">
              View All
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingDishes.map((dish) => (
              <div key={dish.id} className="bg-card rounded-2xl overflow-hidden appetite-shadow card-hover">
                <div className="relative">
                  <div className="h-48 overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {dish.trending && (
                    <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                      <Icon name="Flame" size={14} className="inline mr-1" />
                      Trending
                    </div>
                  )}
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-white appetite-transition">
                    <Icon name="Heart" size={16} />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{dish.name}</h4>
                    <span className="text-lg font-bold text-primary">${dish.price}</span>
                  </div>
                  
                  <p className="text-sm text-text-secondary mb-3">{dish.restaurant}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="text-accent mr-1" />
                      <span className="text-sm font-medium">{dish.rating}</span>
                      <span className="text-sm text-text-secondary ml-1">({dish.reviews})</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {dish.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Button variant="default" fullWidth>
                    <Icon name="Plus" size={16} className="mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Restaurants */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-semibold text-foreground flex items-center">
              <Icon name="Sparkles" size={24} className="mr-3 text-success" />
              New Partners
            </h3>
            <Button variant="outline">
              Explore All
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="bg-card rounded-2xl overflow-hidden appetite-shadow card-hover">
                <div className="flex">
                  <div className="w-32 h-32 flex-shrink-0 overflow-hidden">
                    <Image
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground flex items-center">
                          {restaurant.name}
                          {restaurant.isNew && (
                            <span className="ml-2 bg-success text-success-foreground px-2 py-1 rounded-full text-xs">
                              NEW
                            </span>
                          )}
                        </h4>
                        <p className="text-sm text-text-secondary">{restaurant.cuisine}</p>
                      </div>
                    </div>

                    <div className="flex items-center mb-3">
                      <Icon name="Star" size={14} className="text-accent mr-1" />
                      <span className="text-sm font-medium mr-4">{restaurant.rating}</span>
                      <Icon name="Clock" size={14} className="text-text-secondary mr-1" />
                      <span className="text-sm text-text-secondary">{restaurant.deliveryTime}</span>
                    </div>

                    <div className="bg-accent/10 text-accent px-3 py-2 rounded-lg text-sm font-medium mb-3">
                      <Icon name="Gift" size={14} className="inline mr-2" />
                      {restaurant.specialOffer}
                    </div>

                    <Button variant="outline" size="sm" fullWidth>
                      View Menu
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoveryFeed;