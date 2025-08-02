import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { useCart } from '../../../contexts/CartContext';

const IndianFoodMenu = () => {
  const { addToCart } = useCart();

  const indianFoodItems = [
    {
      id: 1,
      name: "Margherita Pizza",
      description: "Fresh tomatoes, mozzarella cheese, and basil on crispy pizza base",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&h=300&q=80",
      price: 299,
      rating: 4.5,
      reviews: 156,
      tags: ["Vegetarian", "Popular"],
      spiceLevel: 1
    },
    {
      id: 2,
      name: "Classic Burger",
      description: "Juicy beef patty with lettuce, tomato, onions, and special sauce",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&h=300&q=80",
      price: 179,
      rating: 4.2,
      reviews: 95,
      tags: ["Non-Veg", "Classic"],
      spiceLevel: 1
    },
    {
      id: 3,
      name: "Samosas",
      description: "Crispy golden triangular pastries filled with spiced potatoes and peas",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&h=300&q=80",
      price: 49,
      rating: 4.7,
      reviews: 234,
      tags: ["Vegetarian", "Street Food", "Traditional"],
      spiceLevel: 2
    },
    {
      id: 4,
      name: "Pav Bhaji",
      description: "Spicy mixed vegetable curry served with buttered bread rolls",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=300&q=80",
      price: 89,
      rating: 4.6,
      reviews: 178,
      tags: ["Vegetarian", "Mumbai Special", "Street Food"],
      spiceLevel: 3
    },
    {
      id: 5,
      name: "Chole Bhature",
      description: "Spicy chickpea curry served with fluffy deep-fried bread",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=300&q=80",
      price: 119,
      rating: 4.8,
      reviews: 267,
      tags: ["Vegetarian", "North Indian", "Traditional"],
      spiceLevel: 3
    },
    {
      id: 6,
      name: "Vada Pav",
      description: "Mumbai\'s favorite - spicy potato fritter in a bun with chutneys",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&h=300&q=80",
      price: 39,
      rating: 4.4,
      reviews: 145,
      tags: ["Vegetarian", "Mumbai Special", "Street Food"],
      spiceLevel: 2
    }
  ];

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      description: item.description,
      image: item.image,
      price: item.price
    });
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-accent text-4xl font-semibold text-foreground mb-4">
            Authentic Indian Delights
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Experience the rich flavors of India with our handpicked selection of traditional dishes and street food favorites
          </p>
        </div>

        {/* Food Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {indianFoodItems.map((item) => (
            <div key={item.id} className="bg-card rounded-2xl overflow-hidden appetite-shadow card-hover">
              <div className="relative">
                <div className="h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground text-lg">{item.name}</h4>
                  <span className="text-xl font-bold text-primary">₹{item.price}</span>
                </div>
                
                <p className="text-sm text-text-secondary mb-3 line-clamp-2">{item.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button 
                    variant="default" 
                    className="w-full"
                    onClick={() => handleAddToCart(item)}
                  >
                    <Icon name="Plus" size={16} className="mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Offers Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-semibold mb-4">Special Indian Combo Offers!</h3>
          <p className="text-lg opacity-90 mb-6">
            Get 2 Samosas + Pav Bhaji + Lassi for just ₹149. Limited time offer!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" className="bg-white text-orange-600 hover:bg-gray-50">
              <Icon name="Gift" size={16} className="mr-2" />
              View All Offers
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10">
              <Icon name="Phone" size={16} className="mr-2" />
              Call to Order
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndianFoodMenu;