import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = () => {
  const [currentNotification, setCurrentNotification] = useState(0);

  const liveOrders = [
    {
      id: 1,
      customer: "Sarah M.",
      restaurant: "Bella Vista",
      dish: "Truffle Risotto",
      location: "Downtown",
      time: "2 min ago"
    },
    {
      id: 2,
      customer: "Mike R.",
      restaurant: "Seoul Kitchen",
      dish: "Korean BBQ Tacos",
      location: "Midtown",
      time: "4 min ago"
    },
    {
      id: 3,
      customer: "Emma L.",
      restaurant: "The Green Garden",
      dish: "Beetroot Wellington",
      location: "Uptown",
      time: "6 min ago"
    }
  ];

  const communityReviews = [
    {
      id: 1,
      name: "Alex Johnson",
      avatar: "https://randomuser.me/api/portraits/men/24.jpg",
      rating: 5,
      restaurant: "Chef Marco\'s Bistro",
      review: `The truffle risotto was absolutely divine! The flavors were perfectly balanced and the presentation was restaurant-quality. Delivery was quick and the food arrived hot.`,
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      verified: true,
      helpful: 24,
      timeAgo: "2 days ago"
    },
    {
      id: 2,
      name: "Maria Santos",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      restaurant: "Sakura Sushi House",
      review: `Fresh sushi that rivals the best restaurants in Tokyo! The fish quality is exceptional and Chef Hiroshi's attention to detail shows in every piece.`,
      image: "https://images.pixabay.com/photo/2017/10/15/11/41/sushi-2853382_960_720.jpg",
      verified: true,
      helpful: 18,
      timeAgo: "1 week ago"
    },
    {
      id: 3,
      name: "David Chen",
      avatar: "https://randomuser.me/api/portraits/men/18.jpg",
      rating: 5,
      restaurant: "The Green Garden",
      review: `As a long-time vegan, I'm impressed by the creativity and flavor in every dish. The beetroot wellington was a masterpiece that even my meat-eating friends loved!`,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&h=200&q=80",
      verified: true,
      helpful: 31,
      timeAgo: "3 days ago"
    }
  ];

  const partnerships = [
    {
      name: "Culinary Institute",
      logo: "https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      type: "Education Partner"
    },
    {
      name: "Local Food Critics",
      logo: "https://images.pixabay.com/photo/2017/05/07/08/56/pancakes-2291908_960_720.jpg",
      type: "Review Partner"
    },
    {
      name: "Sustainable Dining",
      logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&h=100&q=80",
      type: "Certification"
    }
  ];

  const stats = [
    { label: "Happy Customers", value: "50,000+", icon: "Users" },
    { label: "Partner Restaurants", value: "500+", icon: "Store" },
    { label: "Orders Delivered", value: "1M+", icon: "ShoppingBag" },
    { label: "Cities Served", value: "25+", icon: "MapPin" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentNotification((prev) => (prev + 1) % liveOrders.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [liveOrders.length]);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Live Order Notifications */}
        <div className="mb-16">
          <div className="bg-card rounded-2xl p-6 appetite-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground flex items-center">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse mr-3"></div>
                Live Orders
              </h3>
              <span className="text-sm text-text-secondary">Real-time activity</span>
            </div>
            
            <div className="space-y-3">
              {liveOrders.map((order, index) => (
                <div
                  key={order.id}
                  className={`flex items-center justify-between p-3 rounded-xl appetite-transition ${
                    index === currentNotification ? 'bg-primary/10 border border-primary/20' : 'bg-muted/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="ShoppingBag" size={14} color="white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        <span className="font-semibold">{order.customer}</span> ordered {order.dish}
                      </p>
                      <p className="text-xs text-text-secondary">
                        from {order.restaurant} • {order.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-text-secondary">{order.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community Reviews */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-accent text-3xl font-semibold text-foreground mb-4">
              What Our Community Says
            </h2>
            <p className="text-lg text-text-secondary">
              Real reviews from real food lovers in your neighborhood
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityReviews.map((review) => (
              <div key={review.id} className="bg-card rounded-2xl p-6 appetite-shadow">
                {/* Review Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-foreground">{review.name}</h4>
                        {review.verified && (
                          <Icon name="CheckCircle" size={14} className="text-success" />
                        )}
                      </div>
                      <p className="text-sm text-text-secondary">{review.restaurant}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(review.rating)].map((_, i) => (
                      <Icon key={i} name="Star" size={14} className="text-accent" />
                    ))}
                  </div>
                </div>

                {/* Review Image */}
                <div className="w-full h-32 rounded-xl overflow-hidden mb-4">
                  <Image
                    src={review.image}
                    alt="Food review"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Review Text */}
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  {review.review}
                </p>

                {/* Review Footer */}
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 hover:text-primary appetite-transition">
                      <Icon name="ThumbsUp" size={12} />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                  </div>
                  <span>{review.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon name={stat.icon} size={24} className="text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership Badges */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-foreground mb-6">Trusted Partners</h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {partnerships.map((partner, index) => (
              <div key={index} className="flex items-center space-x-3 opacity-60 hover:opacity-100 appetite-transition">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground text-sm">{partner.name}</div>
                  <div className="text-xs text-text-secondary">{partner.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;