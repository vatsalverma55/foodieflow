import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: "Search",
      title: "Discover",
      description: "Explore restaurants and cuisines through our intelligent search and personalized recommendations",
      image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      features: ["Smart filters", "Cuisine map", "Local favorites", "Dietary preferences"]
    },
    {
      id: 2,
      icon: "Settings",
      title: "Customize",
      description: "Personalize your order with detailed ingredient breakdowns and modification options",
      image: "https://images.pixabay.com/photo/2017/05/07/08/56/pancakes-2291908_960_720.jpg",
      features: ["Ingredient details", "Allergy alerts", "Portion sizes", "Special requests"]
    },
    {
      id: 3,
      icon: "Truck",
      title: "Enjoy",
      description: "Track your order in real-time and enjoy restaurant-quality meals delivered fresh",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&h=300&q=80",
      features: ["Live tracking", "Kitchen cam", "Delivery updates", "Quality guarantee"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-accent text-4xl font-semibold text-foreground mb-4">
            How FoodieFlow Works
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Three simple steps to discover, customize, and enjoy exceptional dining experiences
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-20">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-12`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                    <Icon name={step.icon} size={28} color="white" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-primary">Step {step.id}</span>
                    <h3 className="text-3xl font-semibold text-foreground">{step.title}</h3>
                  </div>
                </div>

                <p className="text-lg text-text-secondary leading-relaxed">
                  {step.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {step.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA based on step */}
                {step.id === 1 && (
                  <div className="pt-4">
                    <button className="inline-flex items-center text-primary font-medium hover:text-primary/80 appetite-transition">
                      Explore Restaurants
                      <Icon name="ArrowRight" size={16} className="ml-2" />
                    </button>
                  </div>
                )}
                
                {step.id === 2 && (
                  <div className="pt-4">
                    <button className="inline-flex items-center text-primary font-medium hover:text-primary/80 appetite-transition">
                      View Sample Menu
                      <Icon name="ArrowRight" size={16} className="ml-2" />
                    </button>
                  </div>
                )}
                
                {step.id === 3 && (
                  <div className="pt-4">
                    <button className="inline-flex items-center text-primary font-medium hover:text-primary/80 appetite-transition">
                      Track Demo Order
                      <Icon name="ArrowRight" size={16} className="ml-2" />
                    </button>
                  </div>
                )}
              </div>

              {/* Visual */}
              <div className="flex-1">
                <div className="relative">
                  <div className="w-full h-80 rounded-3xl overflow-hidden appetite-shadow">
                    <Image
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Floating UI Elements */}
                  {step.id === 1 && (
                    <div className="absolute top-4 right-4 bg-white rounded-xl p-3 appetite-shadow">
                      <div className="flex items-center space-x-2">
                        <Icon name="MapPin" size={16} className="text-primary" />
                        <span className="text-sm font-medium">12 nearby</span>
                      </div>
                    </div>
                  )}
                  
                  {step.id === 2 && (
                    <div className="absolute bottom-4 left-4 bg-white rounded-xl p-3 appetite-shadow">
                      <div className="flex items-center space-x-2">
                        <Icon name="Check" size={16} className="text-success" />
                        <span className="text-sm font-medium">Customized</span>
                      </div>
                    </div>
                  )}
                  
                  {step.id === 3 && (
                    <div className="absolute top-4 left-4 bg-white rounded-xl p-3 appetite-shadow">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium">15 min away</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-semibold mb-4">Ready to start your culinary journey?</h3>
            <p className="text-lg opacity-90 mb-6">Join thousands of food lovers discovering amazing meals every day</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-3 rounded-xl font-medium hover:bg-gray-50 appetite-transition">
                Order Now
              </button>
              <button className="border border-white/30 text-white px-8 py-3 rounded-xl font-medium hover:bg-white/10 appetite-transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;